(() => {
  'use strict';
  if(window!==window.top)return;
  const key='oa:panel-layout:v1';
  let state={collapsed:false,bottom:14,right:14};
  try{Object.assign(state,JSON.parse(sessionStorage.getItem(key)||'{}'));}catch{}
  const save=()=>{try{sessionStorage.setItem(key,JSON.stringify(state));}catch{}};
  globalThis.OADecoratePanel=root=>{
    if(!root||root.querySelector('.oa-shell-bar'))return;
    const host=root.host||root;
    const style=document.createElement('style');
    const scope=root.host?'':'#'+root.id+' ';
      style.textContent=`${scope}.oa-shell-bar{display:flex;align-items:center;gap:7px;padding:10px 12px;border-radius:17px 17px 0 0;background:linear-gradient(120deg,#7464df,#b274c9,#e6a2b6);color:#fff;font:600 13px system-ui;box-sizing:border-box;max-width:100%}
      ${scope}.oa-shell-bar button{flex:0 0 auto;border:1px solid #ffffff66;background:#ffffff24;color:white;border-radius:10px;padding:4px 10px;font:600 14px system-ui;cursor:pointer;line-height:1.2}
      ${scope}.oa-shell-grip{flex:1 1 auto;min-width:0;cursor:grab;touch-action:none;user-select:none;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      ${scope}.oa-shell-bar button:hover{background:#ffffff48}
      ${scope}.oa-menu button:hover{background:#f0eafa!important;box-shadow:0 2px 8px #7464df22}
      ${scope}.oa-menu summary{background:linear-gradient(100deg,#eeeaff,#fff0f5)!important}
      ${scope}.oa-menu p{margin-top:5px}
      ${scope}.oa-menu{font-family:system-ui;color:#554768}
      ${scope}.oa-menu>p:first-child{font-size:16px!important;color:#6e558d!important;line-height:1.5;padding:4px 2px 12px!important;font-weight:700}
      ${scope}.oa-menu details{border:1px solid #e6ddf2;border-radius:16px;margin-bottom:4px;overflow:hidden;background:#ffffffd8;transition:box-shadow .2s ease,border-color .2s ease}
      ${scope}.oa-menu details[open]{border-color:#d4c0ea;box-shadow:0 6px 18px #6f5aa814}
      ${scope}.oa-menu summary{list-style:none;padding:13px 40px 13px 14px!important;font-size:13px;font-weight:650;color:#624a7d;position:relative;cursor:pointer;transition:background .18s ease}
      ${scope}.oa-menu summary::-webkit-details-marker{display:none}
      ${scope}.oa-menu summary:after{content:'';position:absolute;right:16px;top:50%;width:8px;height:8px;border-right:2px solid #9677b3;border-bottom:2px solid #9677b3;transform:translateY(-65%) rotate(45deg);transition:transform .22s ease}
      ${scope}.oa-menu details[open]>summary:after{transform:translateY(-30%) rotate(-135deg)}
      ${scope}.oa-menu details>div{padding:10px!important;gap:8px!important;animation:oaReveal .2s ease}
      @keyframes oaReveal{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:translateY(0)}}
      ${scope}select{appearance:none;-webkit-appearance:none;width:100%;min-height:38px;padding:8px 34px 8px 12px!important;border:1px solid #dfd2ee!important;border-radius:11px!important;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%237e6399' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E") no-repeat right 11px center/14px 14px!important;color:#3d2e52!important;font:500 13px/1.35 system-ui!important;box-shadow:0 1px 3px #6d54880d;cursor:pointer;transition:border-color .18s ease,box-shadow .18s ease,background-color .18s ease}
      ${scope}select:hover{border-color:#c6b0e0!important;background-color:#fcf9ff!important}
      ${scope}select:focus,${scope}select:focus-visible{outline:none!important;border-color:#8b6fd1!important;box-shadow:0 0 0 3px #8b6fd129!important}
      ${scope}select:disabled{opacity:.55;cursor:not-allowed}
      ${scope}input[type=text],${scope}input[type=date],${scope}input[type=number],${scope}input[type=file],${scope}textarea{border:1px solid #dfd2ee!important;border-radius:11px!important;background:#fff!important;color:#3d2e52!important;padding:8px 11px!important;font:500 13px/1.4 system-ui!important;box-shadow:0 1px 3px #6d54880a;transition:border-color .18s ease,box-shadow .18s ease}
      ${scope}input[type=text]:hover,${scope}input[type=date]:hover,${scope}textarea:hover{border-color:#c6b0e0!important}
      ${scope}input[type=text]:focus,${scope}input[type=date]:focus,${scope}textarea:focus{outline:none!important;border-color:#8b6fd1!important;box-shadow:0 0 0 3px #8b6fd129!important}
      ${scope}input[type=file]::file-selector-button{border:1px solid #d9c8ee;border-radius:8px;background:#f3ecfc;color:#5e4680;padding:5px 10px;margin-right:8px;font:600 12px system-ui;cursor:pointer;transition:background .15s ease}
      ${scope}input[type=file]::file-selector-button:hover{background:#e8dcf9}
      ${scope}.oa-action-card{display:flex!important;align-items:center!important;gap:10px!important;text-align:left!important;padding:11px!important;border:1px solid #eee5f4!important;border-radius:14px!important;background:#fff!important;transition:background .16s,box-shadow .16s;color:#514361!important}
      ${scope}.oa-action-card:hover{background:#faf3ff!important;border-color:#d8c2e9!important;box-shadow:0 4px 12px #ab8cc425!important}
      ${scope}.oa-action-card[data-current=true]{background:#f0e8ff!important;border-color:#cbb4ec!important}
      ${scope}.oa-action-icon{display:grid;place-items:center;flex-shrink:0;width:38px;height:38px;background:#f4edfc;border-radius:12px;font-size:21px}
      ${scope}.oa-action-card:nth-child(3n+2) .oa-action-icon{background:#fff0f4}
      ${scope}.oa-action-card:nth-child(3n) .oa-action-icon{background:#eaf8f1}
      ${scope}.oa-action-words{flex:1;min-width:0}
      ${scope}.oa-action-words strong{display:block;font-size:12px;line-height:1.4}
      ${scope}.oa-action-words small{display:block;font-weight:400;color:#93869e;font-size:10px;line-height:1.4;margin-top:3px}
      ${scope}.oa-action-arrow{font-size:22px;color:#b89ac9}
      ${scope}.oa-current-content h3{background:#f2e9fc!important;color:#75558d!important;border-radius:14px!important}
      ${scope}.oa-current-content details{margin:10px 0;border:1px solid #e6ddf2;border-radius:15px;background:#fff;overflow:hidden;transition:box-shadow .2s ease,border-color .2s ease}
      ${scope}.oa-current-content details[open]{padding-bottom:12px;border-color:#d4c0ea;box-shadow:0 6px 18px #6f5aa814}
      ${scope}.oa-current-content details[open]> :not(summary){animation:oaReveal .2s ease}
      ${scope}.oa-current-content details>summary{display:flex;align-items:center;gap:10px;list-style:none;cursor:pointer;position:relative;padding:13px 40px 13px 12px;font:650 13px/1.45 system-ui;color:#624a7d;background:linear-gradient(110deg,#f1eafd,#fff5fa);transition:background .18s ease}
      ${scope}.oa-current-content details>summary::-webkit-details-marker{display:none}
      ${scope}.oa-current-content details>summary:before{content:attr(data-oa-icon);display:grid;place-items:center;flex:0 0 32px;height:32px;border-radius:10px;background:#ffffffc8;font-size:17px}
      ${scope}.oa-current-content details>summary:after{content:'';position:absolute;right:16px;top:50%;width:8px;height:8px;border-right:2px solid #9677b3;border-bottom:2px solid #9677b3;transform:translateY(-65%) rotate(45deg);transition:transform .22s ease}
      ${scope}.oa-current-content details[open]>summary:after{transform:translateY(-30%) rotate(-135deg)}
      ${scope}.oa-current-content details>summary:hover{background:linear-gradient(110deg,#eae0fa,#ffeaf4)}
      ${scope}.oa-current-content details>summary:focus-visible{outline:2px solid #9b7fd1;outline-offset:-3px}
      ${scope}main{scrollbar-width:thin;scrollbar-color:#d0bae8 transparent}
      ${scope}main::-webkit-scrollbar{width:6px}
      ${scope}main::-webkit-scrollbar-thumb{background:#d0bae8;border-radius:99px}
      ${scope}main::-webkit-scrollbar-track{background:transparent}
      ${scope}#cards,${scope}#people,${scope}#eventStudents,${scope}#preview,${scope}ol{scrollbar-width:thin;scrollbar-color:#d0bae8 transparent}
      ${scope}#cards{max-height:none!important;overflow:visible!important}
      ${scope}#cards .card,${scope}.pupil{padding:10px 12px!important;margin:8px 0!important;border:1px solid #e7ddf3!important;border-radius:12px!important;background:#ffffff!important;box-shadow:0 1px 4px #6f5aa80c!important}
      ${scope}.oa-btn-row{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
      ${scope}.oa-btn-row>button{flex:1 1 auto;margin:0!important}
      ${scope}label{font-size:12px;font-weight:600;color:#5a4673;margin:8px 0 4px!important}
      ${scope}main button{font:600 12px system-ui!important;padding:7px 11px!important;border-radius:10px!important;transition:background .15s ease,border-color .15s ease,box-shadow .15s ease}
      ${scope}main button.primary,${scope}#save{background:linear-gradient(120deg,#5b54df,#7a63de)!important;color:#fff!important;border-color:transparent!important;box-shadow:0 3px 10px #5b54df2c!important}
      ${scope}main button.primary:hover,${scope}#save:hover{filter:brightness(1.05)}
      ${scope}main button:disabled{opacity:.48;cursor:not-allowed;box-shadow:none!important}
      ${scope}#status,${scope}#eventStatus{border-radius:12px!important;border:1px solid #e6ddf2!important;background:#f5f0fb!important;color:#4f3a6e!important;font-size:12px!important;padding:10px 12px!important}
      ${scope}.oa-current-content{padding:0 3px 8px;box-sizing:border-box}
      ${scope}.oa-current-content details> :not(summary){margin-left:12px;margin-right:12px;max-width:calc(100% - 24px);box-sizing:border-box}
      ${scope}.oa-current-content main,${scope}main{padding:16px!important}
      ${scope}.oa-student-fold{margin:10px 0!important}
      ${scope}input[type=checkbox]{accent-color:#a17ace}
      ${scope}main{background:#fcf9ff;overflow-x:hidden!important;overflow-y:auto!important;word-wrap:break-word;overflow-wrap:break-word}
      ${scope}main>header,${scope}header{background:linear-gradient(120deg,#a68bd7,#d8a1c1)!important}
      ${scope}footer{padding:6px 14px 8px!important;border-top:1px solid #efe7f7!important;background:#faf6ff!important;color:#9380a8!important;font:500 10.5px system-ui!important;text-align:right!important}
      ${scope}main button{border:1px solid #dfd2ee!important;border-radius:10px!important;background:#f5effd!important;color:#4f3a6e!important;max-width:100%!important;white-space:normal!important;overflow-wrap:anywhere!important;line-height:1.3!important}
      ${scope}main button:hover:not(:disabled){background:#ebe0fa!important;border-color:#cbb4e8!important}
      ${scope}main label,${scope}main p,${scope}main small{max-width:100%!important;overflow-wrap:anywhere!important}
      ${scope}main input[type=file]{max-width:100%!important;overflow:hidden!important;text-overflow:ellipsis!important}
      ${scope}.oa-current-content details>summary{overflow-wrap:anywhere!important;word-break:break-word!important}
      ${scope}.oa-shell-folded{display:none!important}
      ${scope}main{max-height:calc(100vh - 150px)!important}`;
    root.append(style);
    for(const summary of root.querySelectorAll('.oa-current-content details>summary')){
      const text=summary.textContent||'';
      summary.dataset.oaIcon=text.includes('Toplu Sil')||text.includes('Silme')?'🧹':text.includes('Geçmişi')?'🕘':text.includes('Kitap ekle')?'📚':text.includes('Dosya aktar')||text.includes('Dosyadan')?'📂':text.includes('Öğrenci Listesi')?'👥':'✨';
    }
    // Automatically wrap long student lists in a collapsible card with 700+ bulk filter controls.
    for(const listId of ['cards','people','eventStudents']){
      const list=root.getElementById?root.getElementById(listId):root.querySelector('#'+listId);
      if(!list||list.closest('.oa-student-fold'))continue;
      const fold=document.createElement('details');
      fold.className='oa-student-fold';
      fold.open=false;
      const sum=document.createElement('summary');
      sum.dataset.oaIcon='👥';
      sum.textContent='Öğrenci Listesi';
      const bar=document.createElement('div');
      bar.style.cssText='display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:8px 12px 4px;';
      const numLabel=document.createElement('label');
      numLabel.style.cssText='display:inline-flex;align-items:center;gap:4px;margin:0!important;font-size:11px;font-weight:600;color:#5a4673';
      const threshold=document.createElement('input');
      threshold.type='number';
      threshold.min='1';
      threshold.value='700';
      threshold.style.cssText='width:68px!important;padding:4px 6px!important;font-size:11.5px!important;min-height:28px';
      numLabel.append('No sınırı:',threshold);
      const excludeBtn=document.createElement('button');
      excludeBtn.type='button';
      excludeBtn.textContent='700+ dışarıda';
      excludeBtn.title='Sınır ve üzeri numaralı öğrencilerin işaretini kaldır, altındakileri seç';
      excludeBtn.style.cssText='padding:5px 8px!important;font-size:11px!important;margin:0!important';
      const onlyBtn=document.createElement('button');
      onlyBtn.type='button';
      onlyBtn.textContent='Yalnız 700+';
      onlyBtn.title='Yalnız sınır ve üzeri numaralı öğrencileri seç';
      onlyBtn.style.cssText='padding:5px 8px!important;font-size:11px!important;margin:0!important';
      const syncLabels=()=>{
        const lim=Math.max(1,Number(threshold.value)||700);
        excludeBtn.textContent=`${lim}+ dışarıda`;
        onlyBtn.textContent=`Yalnız ${lim}+`;
      };
      threshold.oninput=syncLabels;
      const applyFilter=mode=>{
        const lim=Math.max(1,Number(threshold.value)||700);
        const checks=[...list.querySelectorAll('input[type=checkbox]')].filter(c=>!c.disabled);
        let selected=0;
        for(const c of checks){
          const rowText=(c.closest('.card,.pupil,label,summary')||c.parentElement)?.textContent||'';
          const m=rowText.match(/\b(\d{1,6})\b/);
          if(!m)continue;
          const no=Number(m[1]);
          const shouldCheck=mode==='only'?no>=lim:no<lim;
          if(c.checked!==shouldCheck){
            c.checked=shouldCheck;
            c.dispatchEvent(new Event('change',{bubbles:true}));
          }
          if(shouldCheck)selected++;
        }
        updateCount();
        sum.title=`${selected} öğrenci seçili (sınır: ${lim})`;
      };
      excludeBtn.onclick=()=>applyFilter('exclude');
      onlyBtn.onclick=()=>applyFilter('only');
      bar.append(numLabel,excludeBtn,onlyBtn);
      const updateCount=()=>{
        const n=list.querySelectorAll('.card,.pupil,input[type=checkbox]').length?list.querySelectorAll('input[type=checkbox]').length:0;
        const checked=list.querySelectorAll('input[type=checkbox]:checked').length;
        sum.textContent=n?`Öğrenci Listesi (${checked}/${n} seçili)`:'Öğrenci Listesi';
      };
      list.parentElement.insertBefore(fold,list);
      fold.append(sum,bar,list);
      updateCount();
      try{
        const obs=new MutationObserver(updateCount);
        obs.observe(list,{childList:true,subtree:true});
      }catch{}
      list.addEventListener('change',updateCount,true);
    }
    const tips={'Seçilen kitapları ekle':'Listede görünen kitapları seçili e-Okul sınıfına sırayla ekler.','Durdur':'Yeni kitap gönderimini durdurur. Gönderilmiş kayıt geri alınmaz.','Seçilen kitaplar':'Yüklenecek kitap adlarını ve sayfa sayılarını gösterir.','Sınıfa göre kitap seç':'Hazır kitap listesini seçtiğiniz sınıf düzeyine göre daraltır.','İşlem Geçmişi':'Önceki işlemleri ve sonuçlarını gösterir.','Hazır listeye dön':'Yüklediğiniz dosya yerine hazır kitap kataloğunu açar.','Rapor indir':'İşlem sonuçlarını dosya olarak indirir.'};
    for(const el of root.querySelectorAll('summary,button,select,input[type=file]'))if(!el.title){
      const text=(el.textContent||'').trim();
      el.title=tips[text]||(text.includes('Toplu Sil')?'Seçili sınıfın kitaplarını silme seçeneklerini açar.':el.matches('input[type=file]')?'Word, Excel, metin içeren PDF, CSV veya JSON kitap listesi seçin.':el.matches('select')?'Hazır kitap listesi için sınıf düzeyini seçin.':text?'Bu bölümü açmak veya kapatmak için tıklayın.':'');
    }
    const bar=document.createElement('div');bar.className='oa-shell-bar';
    const grip=document.createElement('span');grip.className='oa-shell-grip';grip.style.cssText='display:inline-flex;align-items:center;gap:7px;';const logo=document.createElement('img');logo.src=OAWebExt.runtime.getURL('icons/icon32.png');logo.alt='e-Okul+';logo.style.cssText='width:20px;height:20px;border-radius:5px;flex:none;display:block;';grip.append(logo,document.createTextNode('e-Okul+ · '+OAWebExt.runtime.getManifest().version));grip.title='Tutun ve istediğiniz konuma sürükleyin';
    const fold=document.createElement('button');fold.type='button';fold.title='Menüyü küçült / aç';
    bar.append(grip,fold);root.prepend(bar);
    const previousHeader=root.querySelector('header');
    if(previousHeader)previousHeader.style.setProperty('display','none','important');
    const previousMain=root.querySelector('main');
    if(previousMain)previousMain.hidden=false;
    host.style.cssText+=';position:fixed;z-index:2147483600;border-radius:18px;background:#fcf9ff;border:1px solid #e8ddf2;box-shadow:0 14px 45px #65569b35;overflow:hidden;';
    const position=()=>{host.style.top='auto';host.style.left='auto';host.style.right=Math.max(0,Math.min(Number(state.right)||14,innerWidth-180))+'px';host.style.bottom=Math.max(0,Math.min(Number(state.bottom)||14,innerHeight-48))+'px';};
    const render=()=>{
      for(const child of root.children)if(child!==bar&&child.tagName!=='STYLE')child.classList.toggle('oa-shell-folded',state.collapsed);
      fold.textContent=state.collapsed?'＋':'−';fold.setAttribute('aria-expanded',String(!state.collapsed));
      host.style.width=state.collapsed?'265px':'390px';host.style.maxWidth='calc(100vw - 20px)';host.style.maxHeight='calc(100vh - 24px)';
      if(!root.host){host.style.padding='0';host.style.overflowY=state.collapsed?'hidden':'auto';const menu=root.querySelector('.oa-menu'),content=root.querySelector('.oa-current-content');for(const el of [menu,content])if(el)el.style.padding='14px';}
      const main=root.querySelector('main');if(main)main.style.maxHeight='calc(100vh - 150px)';position();
    };
    fold.onclick=()=>{state.collapsed=!state.collapsed;save();render();};
    grip.addEventListener('pointerdown',e=>{if(e.button!==0)return;const box=host.getBoundingClientRect(),x=e.clientX,y=e.clientY;grip.setPointerCapture(e.pointerId);
      const move=event=>{state.right=Math.max(0,Math.min(innerWidth-box.width,innerWidth-box.right-(event.clientX-x)));state.bottom=Math.max(0,Math.min(innerHeight-48,innerHeight-box.bottom-(event.clientY-y)));position();};
      const finish=()=>{grip.removeEventListener('pointermove',move);grip.removeEventListener('pointerup',finish);grip.removeEventListener('pointercancel',finish);save();};
      grip.addEventListener('pointermove',move);grip.addEventListener('pointerup',finish);grip.addEventListener('pointercancel',finish);
    });
    window.addEventListener('resize',position);render();
  };
})();
