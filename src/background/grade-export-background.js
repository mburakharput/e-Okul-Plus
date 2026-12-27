// Reading only: never invokes the e-Okul grade-save action.
OAWebExt.runtime.onMessage.addListener((message,sender,reply)=>{
 if(message?.kind!=='grade-export-start')return false;
 if(!sender.tab||!/^https:\/\/e-okul\.meb\.gov\.tr\/IlkOgretim\/OKL\/IOK10007\.aspx$/i.test(sender.url||'')){reply({ok:false,error:'Not ekranı gerekli.'});return false;}
 const tabId=sender.tab.id,frameId=sender.frameId,key=`journal:${tabId}:${frameId}:grade-export`;
 (async()=>{
  const classes=message.classes;if(!Array.isArray(classes)||!classes.length||classes.length>50||new Set(classes).size!==classes.length||classes.some(c=>!/^\d{1,2}-[a-zçğıöşü]$/.test(c)))throw Error('Alınacak sınıfları seçin.');
  if((await OAWebExt.storage.local.get(key))[key]?.running)throw Error('Not alma işlemi sürüyor.');
  const protocol='ogretmen-asistani:eokul-sync:v1',send=m=>OAWebExt.tabs.sendMessage(tabId,{bridge:protocol,...m},{frameId});
  const initial=await send({action:'probe'});if(!initial?.ok||initial.kind!=='grades'||!initial.classId||!initial.year||!initial.course)throw Error('Önce Türkçe dersini ve not sütunlarını seçip Listele düğmesine basın.');
  if(initial.course.trim().toLocaleLowerCase('tr-TR')!=='türkçe')throw Error('Bu sınıf aktarımı Türkçe dersi için hazırlanmıştır.');
  const first=await send({action:'pull',nonce:initial.nonce,context:initial.context});if(!first?.ok||!first.snapshot?.grades?.length)throw Error(first?.error||'Not listesi açık değil.');
  const keys=Object.keys(first.snapshot.grades[0].values);if(!keys.length)throw Error('Alınacak not sütunlarını e-Okul’da seçin.');
  const job={running:true,classes,completed:0,snapshots:[],keys,year:initial.year,term:initial.term,course:initial.course,at:Date.now(),note:'Sınıf notları alınıyor…'};
  await OAWebExt.storage.local.set({[key]:job});reply({ok:true});
  try{for(const classId of classes){let ready=null;for(let attempt=0;attempt<70;attempt++){try{const r=await send({action:'open-roster',classId,year:job.year});if(!r?.ok)throw Error(r?.error||'Sınıf açılamadı.');if(r.step==='ready'){ready=r;break;}}catch(e){if(!/Receiving end|connection|port|closed|Could not establish/i.test(e.message))throw e;}await new Promise(resolve=>setTimeout(resolve,650));}
    if(!ready)throw Error(classId.toUpperCase()+': sınıf listesi açılamadı.');
    if(ready.term!==job.term||ready.course!==job.course)throw Error('Dönem veya ders değişti; işlem durduruldu.');
    const result=await send({action:'pull',nonce:ready.nonce,context:ready.context});const snapshot=result?.snapshot;
    if(!result?.ok||snapshot?.classId!==classId||!snapshot.grades.length||snapshot.grades.some(r=>keys.some(k=>!(k in r.values))))throw Error(classId.toUpperCase()+': seçilen not sütunları okunamadı.');
    job.snapshots.push(snapshot);job.completed++;job.note=job.completed+'/'+classes.length+' sınıf alındı.';await OAWebExt.storage.local.set({[key]:job});
  }job.running=false;job.note='Seçilen '+classes.length+' sınıfın notları hazır. Excel olarak indirebilirsiniz.';}catch(e){job.running=false;job.error=e.message;job.note='İşlem durdu: '+e.message;}
  await OAWebExt.storage.local.set({[key]:job});
 })().catch(e=>reply({ok:false,error:e.message}));return true;
});
