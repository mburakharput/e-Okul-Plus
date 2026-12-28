(function(root){
 'use strict';
 const subGoals={
  'BİLİM':[
   ['B.1','Öğrencilerin bilim etiği ve araştırma sorumluluğu bilincini artırmaya yönelik etkinlikler düzenlenecektir.'],
   ['B.2','Öğrencilerin bilimsel araştırma, yöntem, teknik ve becerilerinin artırılmasına yönelik etkinlikler gerçekleştirilecektir.'],
   ['B.3','Harezmi Eğitim Modeli ile çok boyutlu düşünme becerileri desteklenecektir.'],
   ['B.4','Öğrencilerin analitik ve eleştirel düşünme becerilerini geliştirmelerine yönelik etkinlikler düzenlenecektir.'],
   ['B.5','Öğrencilerin dijital okuryazarlık becerilerinin gelişmesine katkı sağlanarak yenilikçi projeler hazırlamaları teşvik edilecektir.']
  ],
  'DOĞA - ÇEVRE - TOPLUM':[
   ['DÇT.1','Öğrencilere doğanın bir emanet olduğu anlayışının kazandırılması, muhtemel sorunlara karşı önleyici bir tutum benimsetilmesi ve sosyal sorumluluk bilincinin geliştirilmesi amacıyla etkinlikler düzenlenmesi.'],
   ['DÇT.2','Öğrencilerin çevre sorunlarına duyarlılıklarının artırılması ve sürdürülebilir yaşam konusunda sorumluluk bilinçlerinin geliştirilmesi amacıyla etkinlikler düzenlenmesi.'],
   ['DÇT.3','Öğrencilerin geri dönüşüm, atık yönetimi, enerji tasarrufu ve doğa dostu yaşam alışkanlıklarında sorumluluk üstlenmelerini sağlayacak etkinlikler düzenlenmesi.'],
   ['DÇT.4','Öğrencilerin ilk yardım ve güvenli davranışlar konusunda bilgi, beceri ve farkındalık kazanmalarına yönelik etkinlikler düzenlenecektir.'],
   ['DÇT.5','Öğrencilerde afet bilinci oluşturulması amacıyla etkinlikler düzenlenecektir.'],
   ['DÇT.6','Disiplinler arası çevre ve toplum bilinci projeleri geliştirilecektir.']
  ],
  'KÜLTÜR DÜNYAMIZ':[
   ['KD.1','Öğrencilerin millî ve manevi kültürel unsurları tanıması, çevresindeki kültürel simge, değer ve birikimleri fark etmesine yönelik etkinlikler düzenlenecektir.'],
   ['KD.2','Tarihî yapıları, kalıntıları, yerel müzelerdeki nesneleri ve somut eserleri yerinde inceleyerek öğrenmeye yönelik etkinlikler düzenlenecektir.'],
   ['KD.3','Somut olmayan kültürel mirasın kuşaklar arasında aktarımı amacıyla masal, halk oyunu, geleneksel sanat ve sözlü kültür etkinlikleri düzenlenecektir.'],
   ['KD.4','Öğrencilerin tarihî mirası tanıyarak geçmişle bağ kurmalarını ve toplumsal hayata uyum becerilerini geliştirmelerini amaçlayan etkinlikler düzenlenecektir.'],
   ['KD.5','Öğrencilerin millî ve evrensel kültür değerlerinden ilham alarak özgün eserler üretmeleri teşvik edilecek, bu eserlerin sergilenmesi sağlanacaktır.']
  ],
  'SANAT':[
   ['S.1','Öğrencilerin geleneksel sanatları tanımaları, tanıtmaları ve bu sanatlarla ilgili etkinlikler yapmaları sağlanacaktır.'],
   ['S.2','Öğrencilerin sanatçılar ve zanaatkârlarla etkileşimlerini artırmaya yönelik etkinlikler düzenlenecektir.'],
   ['S.3','Öğrencilerin sahne sanatlarına katılımı artırılacaktır.'],
   ['S.4','Öğrencilerin sosyal etkinlikler aracılığıyla sanatı bir araç olarak kullanabilecekleri sosyal sorumluluk projeleri ve etkinlikler düzenlenecektir.'],
   ['S.5','Öğrencilerin sanatın farklı alanları aracılığıyla kendilerini ifade etme becerilerini geliştirecek etkinlikler düzenlenecektir.']
  ],
  'SPOR':[
   ['SP.1','Öğrencilerin düzenli fiziksel aktivite ve sağlıklı yaşam alışkanlıkları kazanmaları amacıyla etkinlikler düzenlenecektir.'],
   ['SP.2','Öğrencilerin sosyal ve duygusal becerilerinin geliştirilmesine katkı sağlayacak spor etkinlikleri gerçekleştirilecektir.'],
   ['SP.3','Kapsayıcı spor ortamlarının yaygınlaştırılması sağlanacaktır.'],
   ['SP.4','Geleneksel sporların tanıtımı yapılacak ve bu sporlara katılımın artırılması sağlanacaktır.'],
   ['SP.5','Adil oyun anlayışı ve etik değerlerin benimsetilmesine yönelik etkinlikler düzenlenecektir.']
  ]
 };

 const pools={
  'BİLİM':[
   ['Güvenli İnternet ve Güçlü Parola Atölyesi','Siber Güvenlik','Öğrencilerle güvenli şifre oluşturma, kişisel bilgi koruma ve oltalama mesajlarını tanıma çalışması.','B.5','Siberay Kulübü'],
   ['Dijital Ayak İzi ve Çevrim İçi Etik Sohbeti','Bilimsel Söyleşi','İnternette yapılan paylaşımların etkilerini ve doğru kaynak kullanma sorumluluğunu konuşma.','B.1','Siberay Kulübü'],
   ['Sosyal Medyada Doğru Bilgiyi Ayırt Etme Etkinliği','Bilimsel Araştırma','Karşılaşılan haberlerin kaynağını sorgulama ve güvenilir bilgiyi ayırt etme uygulaması.','B.4','Siberay Kulübü'],
   ['Suda Yüzen ve Batan Nesneler Deneyi','Deney','Sınıfta su dolu bir kapta uygun nesnelerin yüzme ve batmasını gözlemleme; tahminleri sonuçlarla karşılaştırma.','B.2','Yaşam Becerileri Kulübü'],
   ['Okul Bahçesindeki Bitkileri Gözlemleme','Bilimsel Gözlem','Okul bahçesindeki bitkilerin yaprak ve gövde özelliklerini inceleyip gözlem notları paylaşma.','B.2','Tabiat ve Yaşanabilir Çevre Kulübü'],
   ['Sınıfın Kâğıt Tüketimini Azaltma Çözüm Atölyesi','Problem Çözme','Disiplinler arası yaklaşımla günlük kâğıt israfına yönelik ortak çözüm önerileri geliştirme.','B.3','Tabiat ve Yaşanabilir Çevre Kulübü'],
   ['Kâğıt Üzerinde Labirent Kodlama Çalışması','Kodlama','Kâğıttaki labirenti yön komutlarıyla çözme; komut dizilerini arkadaşlarıyla deneyip düzeltme.','B.5','Siberay Kulübü'],
   ['Okulda Işık ve Elektrik Kullanımı Araştırması','Bilimsel Araştırma','Okuldaki aydınlatma kullanımını gözlemleme; enerji tasarrufu verilerini raporlayıp sunma.','B.4','Tabiat ve Yaşanabilir Çevre Kulübü']
  ],
  'DOĞA - ÇEVRE - TOPLUM':[
   ['Deprem Anında Çök–Kapan–Tutun Tatbikatı','Afet Bilinci','Sınıf içi güvenli alanların belirlenmesi ve deprem anı doğru davranış uygulamasının yapılması.','DÇT.5','Afet Farkındalığı Kulübü'],
   ['Ev ve Okul İçin Afet Çantası Hazırlama Çalışması','Afet Bilinci','Afet çantasında bulunması gereken temel malzemeleri listeleyip örnek tanıtım panosu hazırlama.','DÇT.5','Afet Farkındalığı Kulübü'],
   ['Temel İlk Yardım ve Acil Numara Farkındalık Etkinliği','İlk Yardım','112 Acil Çağrı hattının doğru kullanımı ve temel güvenli davranış kuralları üzerine uygulama.','DÇT.4','Kızılay Kulübü'],
   ['Kızılay Haftası Dayanışma ve Yardımlaşma Etkinliği','Sosyal Sorumluluk','Toplumsal dayanışma bilincini güçlendiren sınıf içi paylaşım ve farkındalık etkinliği.','DÇT.1','Kızılay Kulübü'],
   ['Erişilebilir Okul ve Empati Parkuru Çalışması','Sosyal Sorumluluk','Engelli bireylerin günlük yaşamda karşılaştığı engelleri fark etmeye yönelik empati ve çözüm etkinliği.','DÇT.1','Beyazay Kulübü'],
   ['Beyaz Baston ve İşaret Dili Tanıtım Buluşması','Sosyal Sorumluluk','Temel işaret dili kelimelerini öğrenme ve engelli bireylerle doğru iletişim kurma çalışması.','DÇT.1','Beyazay Kulübü'],
   ['Okulda Paylaşma ve İyilik Kumbarası Etkinliği','Sosyal Sorumluluk','İhtiyaç sahipleriyle dayanışma kültürünü pekiştiren sınıf içi iyilik ve gönüllülük çalışması.','DÇT.1','İyilik Hareketi Kulübü'],
   ['Büyüklerimize Saygı ve Ziyaret Planlama Çalışması','Sosyal Sorumluluk','Aile büyükleri ve toplum üyelerine yönelik nezaket kartları hazırlama ve sosyal bağları güçlendirme.','DÇT.1','İyilik Hareketi Kulübü'],
   ['Ekran ve Teknoloji Bağımlılığına Karşı Farkındalık Afişi','Sağlıklı Yaşam','Dengeli teknoloji ve sağlıklı alışkanlıklar üzerine öğrenci afişleri hazırlayıp panoda sergileme.','DÇT.2','Yeşilay Kulübü'],
   ['Sağlıklı Seçimler ve Hayır Diyebilme Söyleşisi','Sağlıklı Yaşam','Zararlı alışkanlıklardan korunma ve bilinçli karar verme üzerine sınıf içi etkinlik.','DÇT.4','Yeşilay Kulübü'],
   ['Sınıfta Atık Kâğıt Toplama ve Ayrıştırma','Geri Dönüşüm','Sınıftaki temiz atık kâğıtları ayrı kutuda toplama; geri dönüşüm bilincini geliştirme.','DÇT.3','Tabiat ve Yaşanabilir Çevre Kulübü'],
   ['Okul Bahçesinde Fidan Dikimi ve Bakım Çalışması','Ağaç Dikimi','Uygun alanda gerekli izinlerle fidan dikme ve düzenli bakım takvimi oluşturma.','DÇT.1','Tabiat ve Yaşanabilir Çevre Kulübü'],
   ['Okul Lavaboları İçin Su Tasarrufu Afişi Hazırlama','Su Tasarrufu','Su tasarrufu önerilerini afişlere dönüştürme ve izin verilen alanlarda sergileme.','DÇT.2','Tabiat ve Yaşanabilir Çevre Kulübü'],
   ['Okul Bahçesinde Çevre Temizliği Etkinliği','Çevre Temizliği','Öğretmen gözetiminde güvenli atıkları toplama ve atık türlerini ayrıştırma.','DÇT.3','Tabiat ve Yaşanabilir Çevre Kulübü'],
   ['Sınıf Işıkları İçin Enerji Tasarrufu Etiketi Hazırlama','Enerji Tasarrufu','Gereksiz elektrik kullanımını önleyen hatırlatma etiketleri hazırlama.','DÇT.3','Tabiat ve Yaşanabilir Çevre Kulübü'],
   ['Günlük Yaşam Becerileri: Düzen ve Sorumluluk Atölyesi','Sosyal Sorumluluk','Zaman yönetimi, çalışma masası düzeni ve ortak alanlara özen gösterme üzerine uygulamalı etkinlik.','DÇT.6','Yaşam Becerileri Kulübü']
  ],
  'KÜLTÜR DÜNYAMIZ':[
   ['Okunan Hikâyenin Kahramanlarını Tartışma Çemberi','Okuma Çemberleri','Okunan hikâyenin kahramanlarını ve değerlerini küçük gruplarda örneklerle tartışma.','KD.1','Medeniyet ve Düşünce Kulübü'],
   ['Değerlerimiz ve Düşünce Dünyamız Söyleşisi','Münazaralar','Adalet, saygı, dürüstlük ve yardımlaşma kavramları üzerine sınıf içi fikir paylaşımı.','KD.1','Medeniyet ve Düşünce Kulübü'],
   ['Kitap mı Film mi? Sınıf İçi Münazara','Münazaralar','Kitap okuma ve film izleme üzerine iki görüş oluşturup söz sırasıyla gerekçe sunma.','KD.5','Medeniyet ve Düşünce Kulübü'],
   ['Yaşadığımız Şehrin Kültürel Mirası Panosu','Pano Hazırlama Çalışmaları','Şehrin tarihî yerlerini ve kültürel özelliklerini araştırıp görsellerle pano hazırlama.','KD.2','Tarih ve Kültürel Miras Kulübü'],
   ['Yerel Tarih ve Müze Tanıtım Sunumu','Pano Hazırlama Çalışmaları','Yakın çevredeki tarihî yapıları ve müze eserlerini araştırıp sınıfta tanıtma.','KD.4','Tarih ve Kültürel Miras Kulübü'],
   ['Aile Büyüklerinden Geleneksel Masal Derleme','Masal Anlatımları','Kuşaklar arası aktarılan masal ve atasözlerini derleyip sınıfta paylaşma.','KD.3','Tarih ve Kültürel Miras Kulübü'],
   ['Okul Kütüphanesinde Öğrenci Şiir Dinletisi','Şiir Dinletileri','Seçilen millî ve edebî şiirleri sesli okumaya hazırlanıp dinleti sunma.','KD.5','Medeniyet ve Düşünce Kulübü'],
   ['Geleneksel Ev ve Günlük Hayat Eşyaları Araştırması','Pano Hazırlama Çalışmaları','Geçmişte kullanılan gündelik araç gereçleri tanıyıp günümüzdekilerle karşılaştırma.','KD.3','Tarih ve Kültürel Miras Kulübü']
  ],
  'SANAT':[
   ['Okulumu Çiziyorum Temalı Resim Çalışması','Resim','Okul yaşamından bir anı resmetme ve sınıf panosunda sergileme.','S.5','Yaşam Becerileri Kulübü'],
   ['Sınıfta Akran Dayanışması Konulu Drama Çalışması','Drama','Yardımlaşma ve empati üzerine kısa canlandırmalar hazırlayıp çözüm yolları konuşma.','S.3','İyilik Hareketi Kulübü'],
   ['İyilik ve Paylaşma Temalı Poster Tasarımı','Resim','Sanatı toplumsal farkındalık aracı olarak kullanarak sınıf içi poster hazırlama.','S.4','Beyazay Kulübü'],
   ['Kâğıttan Hayvan Figürleri Origami Atölyesi','Origami','Kâğıt katlama yoluyla el becerisi geliştirme ve adımları arkadaşlarına anlatma.','S.1','Yaşam Becerileri Kulübü'],
   ['Geleneksel Motiflerle Ayraç Tasarlama Atölyesi','Resim','Anadolu motiflerini tanıyıp kitap ayracı üzerinde özgün tasarımlar oluşturma.','S.1','Tarih ve Kültürel Miras Kulübü'],
   ['Okul Korosuyla Çocuk Şarkıları Çalışması','Koro','Yaşa uygun şarkıları birlikte seslendirerek ritim ve uyum becerilerini geliştirme.','S.5','Yaşam Becerileri Kulübü'],
   ['Okulda Bir Gün Konulu Kısa Hikâye Yazma','Hikâye Yazma','Hayalî bir okul gününü başlangıç, gelişme ve sonuç bölümleriyle yazıya dökme.','S.5','Medeniyet ve Düşünce Kulübü']
  ],
  'SPOR':[
   ['Sabah Hareket ve Esneme Egzersizi Buluşması','Sağlıklı Yaşam','Düzenli fiziksel aktivite alışkanlığı kazandırmaya yönelik sınıf/bahçe egzersizi.','SP.1','Sağlıklı Yaşam ve Fiziksel Aktivite Kulübü'],
   ['Sağlıklı Beslenme ve Aktif Yaşam Parkuru','Sağlıklı Yaşam','Dengeli beslenme ve hareketli yaşam bilincini pekiştiren eğlenceli istasyon çalışması.','SP.1','Sağlıklı Yaşam ve Fiziksel Aktivite Kulübü'],
   ['Herkes İçin Oyun: Kapsayıcı Takım Oyunları','Kapsayıcı Spor','Tüm öğrencilerin eşit ve keyifle katılabileceği iş birliği odaklı bahçe oyunları.','SP.3','Beyazay Kulübü'],
   ['Teneffüs Satranç Buluşması','Satranç','Satranç taşlarının hareketlerini tekrar edip kısa dostluk karşılaşmaları yapma.','SP.2','Yaşam Becerileri Kulübü'],
   ['Okul Bahçesinde Voleybol Pas Çalışması','Voleybol','Öğretmen gözetiminde temel voleybol pas ve takım oyunu çalışmaları.','SP.1','Sağlıklı Yaşam ve Fiziksel Aktivite Kulübü'],
   ['Okul Sahasında Basketbol Pas ve Şut Çalışması','Basketbol','Eşli ve gruplu basketbol pas-şut çalışmalarıyla iş birliği geliştirme.','SP.1','Sağlıklı Yaşam ve Fiziksel Aktivite Kulübü'],
   ['Okulda Masa Tenisi Dostluk Karşılaşmaları','Masa Tenisi','Fair play kuralları çerçevesinde kısa dostluk karşılaşmaları düzenleme.','SP.5','Sağlıklı Yaşam ve Fiziksel Aktivite Kulübü'],
   ['Sınıfta Mangala Kuralları ve Strateji Atölyesi','Mangala Oyunu','Geleneksel mangala oyununu kurallarına uygun oynayıp stratejileri paylaşma.','SP.4','Tarih ve Kültürel Miras Kulübü']
  ]
 };

 const templates=Object.entries(pools).flatMap(([area,list])=>list.map(([title,category,description,subGoal,club],i)=>({id:area+':'+i,area,title,category,description,subGoal,club})));
 const norm=v=>String(v||'').replace(/\s+/g,' ').trim().toLocaleLowerCase('tr-TR');
 function option(select,label){return Array.from(select?.options||[]).find(o=>norm(o.textContent)===norm(label)&&!o.disabled);}
 function subGoalOption(select,code){if(!select||!code)return null;const n=norm(code);return Array.from(select.options||[]).find(o=>!o.disabled&&norm(o.textContent).startsWith(n)&&/^[^a-z0-9]?/.test(norm(o.textContent).slice(n.length)));}
 function date(value){if(!/^\d{4}-\d{2}-\d{2}$/.test(value))throw Error('Başlama ve bitiş tarihlerini girin.');const d=new Date(value+'T12:00:00Z');if(!Number.isFinite(d.getTime())||d.toISOString().slice(0,10)!==value)throw Error('Tarih geçersiz.');return value.slice(8)+'/'+value.slice(5,7)+'/'+value.slice(0,4);}
 function validate(title,start,end){if(!String(title).trim()||String(title).trim().length>100)throw Error('Etkinlik adı 1–100 karakter olmalı.');date(start);date(end);if(end<start)throw Error('Bitiş tarihi başlama tarihinden önce olamaz.');return {title:String(title).trim(),start:date(start),end:date(end)};}
 function recommended(club){
  const n=norm(club);
  if(/siberay|bilim|fen|teknoloji|bilişim|matematik/.test(n))return 'BİLİM';
  if(/afet|kızılay|beyazay|iyilik|yeşilay|tabiat|çevre|doğa|sağlık/.test(n))return 'DOĞA - ÇEVRE - TOPLUM';
  if(/fiziksel aktivite|spor|satranç|izcilik/.test(n))return 'SPOR';
  if(/resim|müzik|sanat|tiyatro/.test(n))return 'SANAT';
  if(/medeniyet|düşünce|tarih|kültür|miras|kitap|kütüphane|edebiyat|gezi/.test(n))return 'KÜLTÜR DÜNYAMIZ';
  if(/yaşam becerileri/.test(n))return 'DOĞA - ÇEVRE - TOPLUM';
  return null;
 }
 function classes(select){return Array.from(select?.options||[]).filter(o=>o.value&&!['-1','-2','0'].includes(o.value)&&!o.disabled).flatMap(o=>{const m=String(o.textContent).match(/(\d+)\.\s*Sınıf\s*\/\s*([A-ZÇĞİÖŞÜ])\s*Şubesi/i);return m?[{value:o.value,label:m[1]+'/'+m[2].toLocaleUpperCase('tr-TR')}]:[];});}
 const api={subGoals,templates,norm,option,subGoalOption,date,validate,recommended,classes};root.OASocialEvents=api;if(typeof module!=='undefined')module.exports=api;
})(globalThis);
