// Marka ve eşya türüne göre sık görülen sorunlar (sabit bilgi).
// Toplulukta modele özel kronik arıza bulunamayınca ya da marka bilinmeyince gösterilir.
// İçerik üreticilerin destek sayfalarından ve tamir topluluklarındaki yaygın sorunlardan derlendi;
// sayı ya da "kaç kişi çözdü" gibi uydurma veri içermez.
//
// Madde: { baslik, belirti, cozum, kim: 'kendin' | 'yardim' | 'usta', anahtarlar: [teşhis metninde aranan kelimeler] }

const TUR_ADLARI = {
  telefon: 'akıllı telefonlarda',
  bilgisayar: 'bilgisayar ve çevre birimlerinde',
  kulaklik: 'kulaklıklarda',
  'sarj-kablosu': 'şarj kablolarında',
  'sarj-adaptoru': 'şarj adaptörlerinde',
  bisiklet: 'bisikletlerde',
  scooter: 'elektrikli scooterlarda',
  'beyaz-esya': 'beyaz eşyalarda',
  'ev-aleti': 'küçük ev aletlerinde',
  tesisat: 'musluk ve tesisatta',
  elektrik: 'priz ve aydınlatmada',
  mobilya: 'mobilyalarda',
  giyim: 'giysi ve ayakkabılarda',
  saat: 'akıllı saatlerde',
  diger: 'eşyalarda',
}

const MARKA_TUR_ADLARI = {
  telefon: 'telefonlarında',
  kulaklik: 'kulaklıklarında',
  'sarj-kablosu': 'kablolarında',
  'sarj-adaptoru': 'adaptörlerinde',
  scooter: "scooter'larında",
  saat: 'akıllı saatlerinde',
}

const GENEL = {
  telefon: [
    {
      baslik: 'Şarj girişinde toz ve cep tiftiği',
      belirti: 'Kablo gevşek oturur, şarj gidip gelir ya da sadece belli açıda şarj olur.',
      cozum: 'Telefonu kapatıp girişi plastik kürdan ya da kuru, yumuşak bir fırçayla nazikçe temizle. Metal iğne ya da ataş kullanma.',
      kim: 'kendin',
      anahtarlar: ['şarj girişi', 'giriş', 'gevşek', 'temassız'],
    },
    {
      baslik: 'Yıpranmış batarya',
      belirti: 'Şarj çabuk biter, telefon yüzde 20-30 civarında kendiliğinden kapanır ya da ısınır.',
      cozum: 'Batarya değişimi gerekir. Batarya şişmişse (arka kapak kalkıyor, ekran itiliyor) telefonu kullanma ve şarj etme.',
      kim: 'usta',
      anahtarlar: ['batarya', 'pil', 'kapanıyor', 'çabuk bit', 'şiş'],
    },
    {
      baslik: 'Kırık ekran ya da dokunmatik sorunu',
      belirti: 'Camda çatlak, ekranda çizgi ya da lekeler; dokunmatik bazı yerlerde çalışmaz.',
      cozum: 'Ekran değişimi yapılır. Kırık camı bantla kapatmak elini korur ama dokunmatiği düzeltmez.',
      kim: 'usta',
      anahtarlar: ['ekran', 'cam', 'çatla', 'kırık', 'dokunmatik'],
    },
    {
      baslik: 'Yazılım kaynaklı donma ve ısınma',
      belirti: 'Telefon yavaşlar, uygulamalar kapanır, boşta bile ısınır.',
      cozum: 'Yeniden başlat, sistemi güncelle, depolamada yer aç. Düzelmezse yedek alıp fabrika ayarlarına dön.',
      kim: 'kendin',
      anahtarlar: ['yazılım', 'donma', 'donuyor', 'yavaş'],
    },
  ],
  kulaklik: [
    {
      baslik: 'Tek taraf şarj olmuyor',
      belirti: 'Kulaklıklardan biri kutuda şarj olmaz ya da hızlı biter.',
      cozum: 'Kutunun şarjı düşükse önce kutuyu şarj et. Kulaklıktaki ve kutudaki metal temas noktalarını kuru, yumuşak bir bezle sil; sıvı kullanma.',
      kim: 'kendin',
      anahtarlar: ['şarj olmuyor', 'tek taraf', 'bir taraf', 'temas'],
    },
    {
      baslik: 'Bağlantı kopuyor ya da tek taraftan ses geliyor',
      belirti: 'Ses gidip gelir, kulaklıklardan biri telefona bağlanmaz.',
      cozum: 'Telefonda kulaklığı "unut", kulaklığı sıfırlayıp yeniden eşleştir.',
      kim: 'kendin',
      anahtarlar: ['bağlan', 'eşleş', 'kopuyor', 'ses gelmiyor'],
    },
    {
      baslik: 'Ses kısık ya da boğuk',
      belirti: 'Bir taraf diğerinden kısık, ses boğuk geliyor.',
      cozum: 'Hoparlör ızgarasındaki kulak kirini kuru, yumuşak bir fırçayla temizle. Sıvı ya da sivri bir şey kullanma.',
      kim: 'kendin',
      anahtarlar: ['kısık', 'boğuk', 'ızgara', 'kir'],
    },
    {
      baslik: 'Kablolu kulaklıkta kablo kopması',
      belirti: 'Kablo oynatınca ses gidip gelir; çoğunlukla jak ya da kulaklık dibinden kopar.',
      cozum: 'Kopuk yerin kesilip yeniden lehimlenmesi gerekir. Lehim bilen biriyle yapılır.',
      kim: 'yardim',
      anahtarlar: ['kablo', 'jak', 'kopuk'],
    },
  ],
  'sarj-kablosu': [
    {
      baslik: 'Fiş dibinde kılıf soyulması',
      belirti: 'Kablonun fişe girdiği yerde dış kılıf açılmış ya da kırılmış.',
      cozum: 'İç teller sağlamsa makaronla kaplanabilir. İç teller görünüyor ya da kopuksa kullanma, yenisini al.',
      kim: 'kendin',
      anahtarlar: ['soyul', 'kılıf', 'dib'],
    },
    {
      baslik: 'Sadece belli açıda şarj ediyor',
      belirti: 'Kabloyu eğince şarj başlar, düzeltince kesilir.',
      cozum: 'İçeride tel kopmuş demektir. Kopuk yerin kesilip yeni uç takılması ya da kablonun değişmesi gerekir.',
      kim: 'yardim',
      anahtarlar: ['açı', 'eğince', 'gidip gel', 'temassız'],
    },
    {
      baslik: 'Uçta kararma ya da oksit',
      belirti: 'Metal uç kararmış, şarj yavaş ya da kesik kesik.',
      cozum: 'Kuru bir bezle silinebilir. Uç yanmış ya da erimişse kullanma.',
      kim: 'kendin',
      anahtarlar: ['oksit', 'karar', 'paslan'],
    },
  ],
  'sarj-adaptoru': [
    {
      baslik: 'Aşırı ısınma',
      belirti: 'Adaptör şarj sırasında elle tutulamayacak kadar ısınıyor.',
      cozum: 'Kullanmayı bırak. Prize takılan cihazların içi açılmaz; adaptör değiştirilmeli.',
      kim: 'usta',
      anahtarlar: ['ısın', 'sıcak'],
    },
    {
      baslik: 'Yanık kokusu ya da kıvılcım',
      belirti: 'Prize takınca koku, çıtırtı ya da kıvılcım oluyor.',
      cozum: 'Hemen prizden çek ve bir daha kullanma. Bu durum yangın riski taşır.',
      kim: 'usta',
      anahtarlar: ['yanık', 'koku', 'kıvılcım', 'eri'],
    },
    {
      baslik: 'Hızlı şarj çalışmıyor',
      belirti: 'Telefon yavaş şarj oluyor, "hızlı şarj" yazısı çıkmıyor.',
      cozum: 'Adaptörle uyumlu, sağlam bir kablo dene. Sorun kablodaysa sadece kablo değişir.',
      kim: 'kendin',
      anahtarlar: ['yavaş', 'hızlı şarj'],
    },
    {
      baslik: 'Laptop adaptörünün kablo boğazında kırılma',
      belirti: 'Kablonun adaptör kutusuna girdiği yer kırılmış, şarj gidip geliyor.',
      cozum: 'Yüksek güçlü kablo olduğu için bantla kapatma. Kablonun ya da adaptörün değişmesi gerekir.',
      kim: 'yardim',
      anahtarlar: ['boğaz', 'laptop'],
    },
  ],
  bisiklet: [
    {
      baslik: 'Patlak iç lastik',
      belirti: 'Lastik sürekli iniyor ya da bir anda söndü.',
      cozum: 'İç lastik çıkarılıp delik bulunur ve yamalanır. Lastik levyesi ve yama seti yeter.',
      kim: 'kendin',
      anahtarlar: ['lastik', 'patla', 'iniyor', 'sön'],
    },
    {
      baslik: 'Paslı ya da kuru zincir',
      belirti: 'Zincir gıcırdar, paslanmış, pedal çevirmek zorlaşmış.',
      cozum: 'Zinciri temizleyip zincir yağıyla yağla. Çok paslı ya da uzamışsa zincir değişir.',
      kim: 'kendin',
      anahtarlar: ['zincir', 'pas', 'gıcır'],
    },
    {
      baslik: 'Zayıf fren',
      belirti: 'Fren kolu sonuna kadar gidiyor, bisiklet geç duruyor.',
      cozum: 'Fren kablosunun gerginliği ayarlanır ya da aşınmış balatalar değişir.',
      kim: 'yardim',
      anahtarlar: ['fren', 'balata'],
    },
    {
      baslik: 'Vites atlıyor',
      belirti: 'Vites değiştirirken zincir atlıyor ya da istenen vitese geçmiyor.',
      cozum: 'Vites kablosu ve aktarıcı ayarı yapılır.',
      kim: 'yardim',
      anahtarlar: ['vites', 'atlı', 'atıyor'],
    },
  ],
  scooter: [
    {
      baslik: 'Lastik iniyor',
      belirti: 'Lastik yumuşak, sürüş ağırlaşmış ya da patlamış.',
      cozum: 'Basıncı ayda bir kılavuzdaki değere göre kontrol et. Patlak iç lastik değişimi biraz alet ister.',
      kim: 'yardim',
      anahtarlar: ['lastik', 'patla', 'iniyor'],
    },
    {
      baslik: 'Gidonda boşluk ya da sallanma',
      belirti: 'Gidon ve direk sürüşte sallanıyor, tıkırtı geliyor.',
      cozum: 'Katlama mekanizması ve direk somunları kılavuza göre ayarlanır. Sallanırken binme.',
      kim: 'yardim',
      anahtarlar: ['gidon', 'boşluk', 'salla', 'katla'],
    },
    {
      baslik: 'Fren zayıf tutuyor',
      belirti: 'Scooter geç duruyor, fren kolu boşta.',
      cozum: 'Fren kablosu gerginliği ve balatalar kontrol edilir.',
      kim: 'yardim',
      anahtarlar: ['fren'],
    },
    {
      baslik: 'Hata kodu ya da batarya sorunu',
      belirti: 'Ekranda hata kodu çıkıyor, scooter çalışmıyor ya da menzil çok düşmüş.',
      cozum: 'Batarya ve elektronik kısım kendin açılmaz. Yetkili servise ya da scooter ustasına götür.',
      kim: 'usta',
      anahtarlar: ['hata', 'batarya', 'menzil', 'çalışmıyor'],
    },
  ],
  saat: [
    {
      baslik: 'Şarj olmuyor',
      belirti: 'Saat şarj tabanında şarj olmuyor ya da şarj gidip geliyor.',
      cozum: 'Saatin altındaki ve şarj tabanındaki temas yüzeylerini kuru, yumuşak bir bezle temizle; saati tabana tam oturt. Orijinal şarj aletini kullan.',
      kim: 'kendin',
      anahtarlar: ['şarj'],
    },
    {
      baslik: 'Pil çabuk bitiyor',
      belirti: 'Saat bir günü çıkarmıyor.',
      cozum: 'Saati ve telefonu güncelle, sürekli açık ekran ve gereksiz bildirimleri kapat. Pil yıpranmışsa değişim gerekir.',
      kim: 'kendin',
      anahtarlar: ['pil', 'batarya', 'çabuk bit'],
    },
    {
      baslik: 'Kopuk kayış ya da pim',
      belirti: 'Kayış koptu ya da saate takılmıyor.',
      cozum: 'Aynı ölçüde yeni bir kayış takılır. Çoğu kayış alet gerekmeden değişir.',
      kim: 'kendin',
      anahtarlar: ['kayış', 'kordon', 'pim'],
    },
    {
      baslik: 'Pil şişmesi ya da ekranın kalkması',
      belirti: 'Ekran gövdeden ayrılıyor ya da kabarık görünüyor.',
      cozum: 'Saati kullanma ve şarj etme. Şişmiş pil tehlikelidir; servise götür.',
      kim: 'usta',
      anahtarlar: ['şiş', 'kalk', 'kabar'],
    },
  ],
  'bilgisayar': [
    {
      baslik: 'Klavyede tuş çıktı ya da basmıyor',
      belirti: 'Tuş kapağı yerinden çıktı ya da basınca yazmıyor.',
      cozum: 'Tuş kapağını yerine hizalayıp "klik" sesiyle oturana kadar bastır. Altına kırıntı kaçtıysa bilgisayarı kapatıp klavyeyi ters çevir, hafifçe vur ya da basınçlı havayla temizle. Klipsi kırık tuş için yedek tuş kapağı bulunur.',
      kim: 'kendin',
      anahtarlar: ['tuş', 'klavye', 'kapak'],
    },
    {
      baslik: 'Mouse çift tıklıyor ya da imleç zıplıyor',
      belirti: 'Bir kez basınca çift tıklıyor, imleç kendi kendine kayıyor.',
      cozum: 'Alttaki sensörün tozunu temizle, mouse\'u düz ve parlak olmayan bir yüzeyde kullan; kablosuzsa pilini değiştir. Çift tıklama çoğunlukla düğmenin altındaki anahtarın yıpranmasıdır, değişimi lehim ister.',
      kim: 'yardim',
      anahtarlar: ['mouse', 'fare', 'tıkl', 'imleç'],
    },
    {
      baslik: 'Çok ısınıyor, fan bağırıyor',
      belirti: 'Bilgisayar ısınıyor, yavaşlıyor, fan sürekli yüksek sesle dönüyor.',
      cozum: 'Havalandırma deliklerini basınçlı havayla temizle, yatak ya da yorgan gibi yumuşak yüzeyde kullanma. İç temizlik ve termal macun değişimi için kasanın açılması gerekir.',
      kim: 'yardim',
      anahtarlar: ['ısın', 'fan', 'sıcak', 'gürültü'],
    },
    {
      baslik: 'Ekran görüntü vermiyor ya da çizgili',
      belirti: 'Ekran kararıyor, çizgi ya da renk bozukluğu var.',
      cozum: 'Monitörde kabloyu iki ucundan çıkarıp tak, başka kablo ya da girişle dene. Dizüstünde harici bir ekrana bağla: orada görüntü varsa sorun ekranda ya da ekran kablosundadır. Ekran değişimi ustaya bırakılır.',
      kim: 'usta',
      anahtarlar: ['ekran', 'görüntü', 'çizgi', 'monitör'],
    },
    {
      baslik: 'Pil şişmesi',
      belirti: 'Kasa kabarıyor, touchpad yükseliyor ya da kapak tam kapanmıyor.',
      cozum: 'Bilgisayarı kullanma ve şarja takma. Şişmiş pil tehlikelidir; servise götür.',
      kim: 'usta',
      anahtarlar: ['şiş', 'kabar', 'batarya'],
    },
  ],
  'beyaz-esya': [
    {
      baslik: 'Çamaşır makinesi suyu boşaltmıyor',
      belirti: 'Program sonunda içinde su kalıyor ya da sıkmıyor.',
      cozum: 'Makineyi fişten çek. Alt ön kapaktaki pompa filtresinin altına havlu ve düz bir kap koy, filtreyi yavaşça çevirip aç; içindeki bozuk para, toka gibi şeyleri temizle. Gider hortumunun bükülmediğine bak.',
      kim: 'kendin',
      anahtarlar: ['boşalt', 'su kal', 'pompa', 'filtre', 'sıkmıyor'],
    },
    {
      baslik: 'Sıkmada çok sallanıyor, yürüyor',
      belirti: 'Sıkma sırasında makine sarsılıyor, yerinden kayıyor.',
      cozum: 'Makine düz durmuyor ya da çamaşır bir tarafa toplanmış. Ayaklarını çevirerek dengele; yeni taşındıysa arkadaki nakliye cıvatalarının sökülüp sökülmediğine bak.',
      kim: 'kendin',
      anahtarlar: ['salla', 'titre', 'yürü', 'sarsıl'],
    },
    {
      baslik: 'Bulaşıkları temiz yıkamıyor',
      belirti: 'Bulaşıklarda kir ve leke kalıyor.',
      cozum: 'Makineyi fişten çek, dipteki filtreyi çıkarıp ılık suyla yıka, pervanelerin deliklerini kürdanla aç. Tuz ve parlatıcı haznelerini doldur.',
      kim: 'kendin',
      anahtarlar: ['yıkamıyor', 'leke', 'kirli', 'bulaşık'],
    },
    {
      baslik: 'Buzdolabı soğutmuyor',
      belirti: 'İçi yeterince soğumuyor ya da arka duvarı buzlanıyor.',
      cozum: 'Termostat ayarına, kapı lastiğinin tam kapandığına ve arkadaki ızgaranın havalandığına bak. Motor çalıştığı halde soğutmuyorsa gaz ya da kompresör sorunudur; yetkili servise bırak.',
      kim: 'usta',
      anahtarlar: ['soğut', 'buzdolab', 'buzlan'],
    },
    {
      baslik: 'Altından su sızdırıyor',
      belirti: 'Makinenin altında su birikiyor.',
      cozum: 'Fişten çek ve su vanasını kapat. Giriş hortumunun bağlantısını ve contasını kontrol et. Su gövdenin içinden geliyorsa servise götür.',
      kim: 'yardim',
      anahtarlar: ['sız', 'akıt', 'su kaç', 'su birik'],
    },
    {
      baslik: 'Hiç çalışmıyor ya da hata kodu veriyor',
      belirti: 'Makine açılmıyor ya da ekranda hata kodu çıkıyor.',
      cozum: 'Prize başka bir cihaz takarak prizi dene, kapının tam kapandığından emin ol. Hata kodunun anlamı kullanım kılavuzunda yazar. Elektronik kart ve motor arızası yetkili servis işidir.',
      kim: 'usta',
      anahtarlar: ['çalışmıyor', 'hata', 'kod', 'açılmıyor'],
    },
  ],
  'ev-aleti': [
    {
      baslik: 'Süpürge eskisi gibi çekmiyor',
      belirti: 'Süpürge açılıyor ama tozu çekmiyor.',
      cozum: 'Torba ya da hazne dolmuş, filtre tıkanmış ya da hortumda bir şey sıkışmış olabilir. Hazneyi boşalt, filtreyi yıkayıp tamamen kurut, hortumun içini kontrol et.',
      kim: 'kendin',
      anahtarlar: ['çekmiyor', 'emiş', 'süpürge', 'filtre'],
    },
    {
      baslik: 'Su ısıtıcı kireçlenmiş',
      belirti: 'İçi beyaz tabakayla kaplanmış, geç kaynıyor.',
      cozum: 'Yarısına kadar su ve 2 yemek kaşığı limon tuzu ya da bir bardak sirke koyup kaynat, bir saat beklet. Sonra iki kez temiz suyla kaynatıp dök.',
      kim: 'kendin',
      anahtarlar: ['kireç', 'geç kayn', 'ısıtıcı', 'kettle'],
    },
    {
      baslik: 'Kablo yıpranmış ya da fiş ısınıyor',
      belirti: 'Kablonun dışı soyulmuş, fiş ısınıyor ya da yanık kokuyor.',
      cozum: 'Kullanmayı bırak. Açıkta tel ya da yanık izi varsa kablonun değişmesi gerekir; bantla sarmak güvenli değildir.',
      kim: 'usta',
      anahtarlar: ['kablo', 'fiş', 'yanık', 'koku', 'soyul'],
    },
    {
      baslik: 'Hiç çalışmıyor',
      belirti: 'Fişe takınca hiç tepki vermiyor.',
      cozum: 'Prizi başka bir cihazla dene. Ütü ve ısıtıcılarda içerdeki termostat ya da ısı sigortası atmış olabilir; cihazın açılmasını gerektirir.',
      kim: 'yardim',
      anahtarlar: ['çalışmıyor', 'açılmıyor', 'ısıtmıyor'],
    },
  ],
  'tesisat': [
    {
      baslik: 'Musluk kapalıyken damlatıyor',
      belirti: 'Kol kapalı olduğu halde musluk damla damla akıyor.',
      cozum: 'Lavabonun altındaki vanayı kapat. Kolu sök; tek kollu muslukta kartuşu, eski tip muslukta contayı aynısıyla değiştir. Eski parçayı nalbura götürürsen aynısını kolayca bulursun.',
      kim: 'kendin',
      anahtarlar: ['damla', 'kartuş', 'conta'],
    },
    {
      baslik: 'Su zayıf akıyor',
      belirti: 'Musluktan su ince ya da dağınık akıyor.',
      cozum: 'Musluğun ucundaki süzgeci (perlatör) bir bezle tutarak çevirip sök, sirkeli suda bekletip kirecini temizle ve geri tak.',
      kim: 'kendin',
      anahtarlar: ['zayıf', 'az ak', 'tazyik', 'basınç', 'perlatör', 'kireç'],
    },
    {
      baslik: 'Lavabo ya da gider tıkalı',
      belirti: 'Su geç gidiyor ya da hiç gitmiyor.',
      cozum: 'Önce pompa (vantuz) dene. Lavabo altındaki sifonu altına kova koyarak sök ve temizle. Saç tıkanmasında plastik gider teli işe yarar. Gider açıcı kimyasalları birbirine karıştırma.',
      kim: 'kendin',
      anahtarlar: ['tıka', 'geç gid', 'yavaş', 'gider', 'sifon'],
    },
    {
      baslik: 'Klozet sürekli su akıtıyor',
      belirti: 'Rezervuar dolup durmuyor, klozete sürekli su akıyor.',
      cozum: 'Rezervuar kapağını aç. Şamandıranın ayarı bozulmuş ya da dipteki boşaltma contası yıpranmış olabilir. Şamandırayı ayarla, conta yıpranmışsa yenisiyle değiştir.',
      kim: 'kendin',
      anahtarlar: ['rezervuar', 'klozet', 'sürekli', 'şamandıra'],
    },
    {
      baslik: 'Duvardan ya da tavandan su sızıyor',
      belirti: 'Duvarda ıslaklık, tavanda damlama ya da leke var.',
      cozum: 'Ana su vanasını kapat ve suyun prize ya da elektriğe ulaşmadığından emin ol. Duvar içindeki borular tesisatçı işidir.',
      kim: 'usta',
      anahtarlar: ['duvar', 'tavan', 'kaçak', 'rutubet', 'sızıntı'],
    },
    {
      baslik: 'Kombi ya da şofben çalışmıyor',
      belirti: 'Sıcak su gelmiyor, petekler ısınmıyor ya da ekranda hata var.',
      cozum: 'Kombinin ekranındaki hata kodunu ve su basıncını (çoğunda 1-2 bar arası) kontrol et. Gaz kokusu varsa elektrik düğmelerine dokunma, pencereleri aç, binadan çık ve 187\'yi ara. Onarımı yetkili servis yapar.',
      kim: 'usta',
      anahtarlar: ['kombi', 'şofben', 'petek', 'sıcak su', 'gaz'],
    },
  ],
  'elektrik': [
    {
      baslik: 'Ampul yanmıyor',
      belirti: 'Lamba açılınca yanmıyor.',
      cozum: 'Şalteri kapat, ampul soğuyunca aynı duy tipinde (E27, E14 gibi) yenisini tak. Yeni ampul de yanmıyorsa sorun duyda ya da kablodadır; elektrikçiye bırak.',
      kim: 'kendin',
      anahtarlar: ['ampul', 'yanmıyor', 'duy'],
    },
    {
      baslik: 'Sigorta sürekli atıyor',
      belirti: 'Elektrik sık sık kesiliyor, sigorta iniyor.',
      cozum: 'Aynı hatta ısıtıcı, fırın, ütü gibi güçlü cihazlar aynı anda çalışıyor olabilir; cihazları ayır. Yine atıyorsa elektrikçi çağır.',
      kim: 'yardim',
      anahtarlar: ['sigorta', 'şalter', 'kesil'],
    },
    {
      baslik: 'Priz gevşek, kararmış ya da ısınıyor',
      belirti: 'Fiş oynuyor, prizde kararma ya da yanık izi var.',
      cozum: 'Prizi kullanma ve o hattın sigortasını kapat. Yanık izi yangın riskidir; değişimi elektrikçi yapmalı.',
      kim: 'usta',
      anahtarlar: ['priz', 'gevşek', 'karar', 'yanık', 'kıvılcım'],
    },
    {
      baslik: 'Uzatma kablosu ısınıyor',
      belirti: 'Grup priz ya da uzatma ısınıyor, fişler gevşek.',
      cozum: 'Uzatmaya ısıtıcı gibi güçlü cihaz takma, uzatmaları birbirine ekleme. Erimiş ya da kararmış uzatmayı at, yenisini al.',
      kim: 'kendin',
      anahtarlar: ['uzatma', 'grup priz', 'çoklu priz'],
    },
    {
      baslik: 'Lamba titriyor ya da yanıp sönüyor',
      belirti: 'Işık titriyor, kendi kendine yanıp sönüyor.',
      cozum: 'Şalteri kapatıp ampulü sık. LED ampul, ışık ayarlı (dimmer) düğmeyle uyumsuz olabilir. Düğmede ya da kabloda gevşeklik varsa elektrikçi işidir.',
      kim: 'yardim',
      anahtarlar: ['titre', 'yanıp sön'],
    },
  ],
  'mobilya': [
    {
      baslik: 'Dolap kapağı sarkmış',
      belirti: 'Kapak eğik duruyor, tam kapanmıyor.',
      cozum: 'Menteşenin üstündeki ayar vidalarıyla kapağı yukarı-aşağı ve sağa-sola ayarla. Vida yuvası dağıldıysa deliği tahta tutkalı ve kürdanla doldur, kuruyunca yeniden vidala.',
      kim: 'kendin',
      anahtarlar: ['kapak', 'sark', 'menteşe', 'kapanmıyor'],
    },
    {
      baslik: 'Masa ya da sandalye sallanıyor',
      belirti: 'Oturunca ya da yaslanınca sallanıyor.',
      cozum: 'Bağlantı vidalarını sık. Ahşap geçmeler gevşediyse ayır, tahta tutkalıyla yapıştır ve bir gece sıkıştırarak beklet.',
      kim: 'kendin',
      anahtarlar: ['salla', 'gevşe', 'sandalye', 'masa'],
    },
    {
      baslik: 'Çekmece takılıyor ya da düşüyor',
      belirti: 'Çekmece zor açılıyor ya da raydan çıkıyor.',
      cozum: 'Rayların vidalarını sık ve rayı temizle. Kırık rayı aynı ölçüde yenisiyle değiştir.',
      kim: 'kendin',
      anahtarlar: ['çekmece', 'ray', 'takıl'],
    },
    {
      baslik: 'Kapı kolu ya da kilit sorunu',
      belirti: 'Kol sarkıyor, kilit dili takılıyor ya da anahtar zor dönüyor.',
      cozum: 'Kol sarkıyorsa yandaki küçük vidayı sık. Kilit takılıyorsa kuru kayganlaştırıcı (grafit ya da silikon sprey) kullan. Kilit değişimi çilingir işidir.',
      kim: 'yardim',
      anahtarlar: ['kapı', 'kilit', 'kol', 'anahtar'],
    },
    {
      baslik: 'Kırık ya da çatlak ahşap',
      belirti: 'Parça çatladı ya da kırıldı.',
      cozum: 'Temiz bir çatlakta tahta tutkalı sür ve sıkıştırarak kurut. Yatak ya da raf gibi yük taşıyan bir parça kırıldıysa üstüne yük koyma, bir ustaya göster.',
      kim: 'yardim',
      anahtarlar: ['kırık', 'çatla', 'kırıl'],
    },
    {
      baslik: 'Dolap öne eğiliyor',
      belirti: 'Dolap ya da kitaplık öne yatıyor, sallanıyor.',
      cozum: 'Ağır dolap ve kitaplıklar devrilebilir. Duvara sabitleme aparatıyla bağla, ağır eşyaları alt raflara koy.',
      kim: 'kendin',
      anahtarlar: ['eğil', 'devril', 'yatık'],
    },
  ],
  'giyim': [
    {
      baslik: 'Fermuar kayıyor ya da açılıyor',
      belirti: 'Fermuar kapanıyor ama arkasından açılıyor.',
      cozum: 'Sürgü gevşemiştir: pense ile sürgünün iki yanını hafifçe sık, sonra dene. Dişler kırıksa fermuarı terzi değiştirir.',
      kim: 'kendin',
      anahtarlar: ['fermuar', 'sürgü'],
    },
    {
      baslik: 'Düğme düştü',
      belirti: 'Düğme koptu ya da sallanıyor.',
      cozum: 'İğne iplikle 4-5 tur dik; düğmenin altında ipliği birkaç kez sararak küçük bir sap oluştur.',
      kim: 'kendin',
      anahtarlar: ['düğme'],
    },
    {
      baslik: 'Söküklük ya da yırtık',
      belirti: 'Dikiş yeri açıldı ya da kumaş yırtıldı.',
      cozum: 'Dikiş yeri sökülmüşse aynı renk iplikle kapat. Kumaş yırtıldıysa yama yapılır ya da terziye götürülür.',
      kim: 'kendin',
      anahtarlar: ['sökük', 'yırt', 'delik'],
    },
    {
      baslik: 'Ayakkabı tabanı açıldı',
      belirti: 'Taban ön ucundan ya da yanından ayrılıyor.',
      cozum: 'Yüzeyleri temizle ve kurut, ayakkabı yapıştırıcısıyla yapıştırıp bir gece sıkıştır. Taban aşındıysa kunduracı yeni taban (pençe) atar.',
      kim: 'kendin',
      anahtarlar: ['taban', 'açıl', 'ayakkabı'],
    },
    {
      baslik: 'Bavul tekerleği ya da sapı kırıldı',
      belirti: 'Tekerlek dönmüyor, sap çıkmıyor ya da koptu.',
      cozum: 'Teker ve sapların çoğu vidalıdır, yedek parçası bulunur. Perçinli olanları çanta tamircisi ya da kunduracı değiştirir.',
      kim: 'yardim',
      anahtarlar: ['teker', 'bavul', 'çanta', 'sap'],
    },
  ],
  diger: [
    {
      baslik: 'Kırık ya da çatlak plastik parça',
      belirti: 'Kapak, klips ya da tutamak kırıldı.',
      cozum: 'Temiz kırıkta plastiğe uygun bir yapıştırıcı kullan ve kuruyana kadar sıkıştır. Isınan ya da elektrikli bir parçaysa yapıştırma; parçayı yenisiyle değiştir.',
      kim: 'kendin',
      anahtarlar: ['kırık', 'kırıl', 'çatla', 'plastik'],
    },
    {
      baslik: 'Şarj ya da temas sorunu',
      belirti: 'Cihaz şarj olmuyor ya da kablo gevşek oturuyor.',
      cozum: 'Giriş ve temas noktalarını kuru, yumuşak bir fırçayla temizle; başka bir kabloyla dene.',
      kim: 'kendin',
      anahtarlar: ['şarj', 'temas', 'giriş'],
    },
    {
      baslik: 'Basılı kalan ya da çalışmayan düğme',
      belirti: 'Düğme takılıyor, basınca tepki vermiyor.',
      cozum: 'Çoğunlukla kir ya da yıpranmadır. Cihazın açılması gerekiyorsa bilen biriyle yap.',
      kim: 'yardim',
      anahtarlar: ['düğme', 'tuş', 'basılı'],
    },
    {
      baslik: 'Batarya sorunu',
      belirti: 'Cihaz şarj tutmuyor, ısınıyor ya da şişmiş.',
      cozum: 'Batarya değişimi ustaya bırakılır. Şişmiş bataryalı cihazı kullanma.',
      kim: 'usta',
      anahtarlar: ['batarya', 'pil', 'şiş'],
    },
  ],
}

// Markaya özel bilinen sorunlar: üreticinin kendi destek sayfasında ya da tamir topluluklarında
// sık anlatılanlar. Burada olmayan marka ve türlerde yukarıdaki genel liste kullanılır.
const MARKALAR = {
  apple: {
    telefon: [
      {
        baslik: 'Şarj girişinde cep tiftiği birikmesi',
        belirti: 'Kablo tam oturmuyor, şarj gidip geliyor. iPhone\'larda en sık görülen şarj sorunlarından biri.',
        cozum: 'Telefonu kapatıp girişi plastik kürdanla nazikçe temizle. Metal iğne kullanma; uçlar kırılırsa giriş modülü değişir.',
        kim: 'kendin',
        anahtarlar: ['şarj girişi', 'giriş', 'gevşek', 'lightning', 'temassız'],
      },
      {
        baslik: 'Pil sağlığının düşmesi',
        belirti: 'Şarj çabuk bitiyor, telefon yavaşlıyor ya da kendiliğinden kapanıyor.',
        cozum: 'Ayarlar > Pil > Pil Sağlığı bölümüne bak. Değer çok düşükse pil değişimi gerekir; bunu ustaya bırak. Pil şişmişse (arka kapak ya da ekran kalkıyor) telefonu kullanma ve şarj etme.',
        kim: 'usta',
        anahtarlar: ['batarya', 'pil', 'kapanıyor', 'çabuk bit', 'şiş'],
      },
      {
        baslik: 'Face ID çalışmıyor',
        belirti: 'Yüz tanıma "kullanılamıyor" diyor ya da tanımıyor.',
        cozum: 'Önce ön kameranın üstünü temizle ve yüzünü yeniden tanıt. Düşme sonrası başladıysa ön kamera sistemi onarılmalı.',
        kim: 'usta',
        anahtarlar: ['face id', 'yüz tanıma', 'ön kamera'],
      },
      {
        baslik: 'Kırık ekran',
        belirti: 'Düşme sonrası camda çatlak ya da ekranda çizgiler.',
        cozum: 'iPhone\'larda en sık yapılan onarım ekran değişimidir. Kendin açmaya çalışma.',
        kim: 'usta',
        anahtarlar: ['ekran', 'cam', 'çatla', 'kırık'],
      },
    ],
    kulaklik: [
      {
        baslik: 'Tek AirPods şarj olmuyor',
        belirti: 'Kulaklıklardan biri kutuda şarj olmuyor ya da çok hızlı bitiyor.',
        cozum: 'Kutunun şarjı düşükse iki kulaklığı birden şarj edemez; önce kutuyu şarj et. Kulaklığın altındaki ve kutudaki temas noktalarını kuru bezle temizle.',
        kim: 'kendin',
        anahtarlar: ['şarj olmuyor', 'tek kulak', 'tek taraf', 'bir taraf', 'temas'],
      },
      {
        baslik: 'Tek kulakta cızırtı',
        belirti: 'Gürültülü ortamda ya da gürültü engelleme açıkken cızırtı, statik ses.',
        cozum: 'Kulaklığı sıfırla ve telefonu güncelle. Devam ederse sadece o tek kulaklık değiştirilebilir.',
        kim: 'yardim',
        anahtarlar: ['cızırt', 'statik', 'hışırt'],
      },
      {
        baslik: 'Ses kısık geliyor',
        belirti: 'Bir AirPods diğerinden belirgin şekilde kısık.',
        cozum: 'Hoparlör ızgarasındaki kiri kuru, yumuşak bir fırçayla temizle. Sıvı kullanma.',
        kim: 'kendin',
        anahtarlar: ['kısık', 'boğuk', 'ızgara', 'kir'],
      },
    ],
    'sarj-kablosu': [
      {
        baslik: 'Fiş dibinden soyulma',
        belirti: 'Lightning kablolarında çok bilinen sorun: kılıf fişin dibinden çatlar ve soyulur.',
        cozum: 'Kabloyu çekerek değil fişten tutarak çıkar. İç teller sağlamsa makaronla kaplanabilir; teller görünüyorsa kullanma ve yenisini al.',
        kim: 'kendin',
        anahtarlar: ['soyul', 'kılıf', 'dib', 'çatla'],
      },
      {
        baslik: 'Belli açıda şarj ediyor',
        belirti: 'Kablo eğilince şarj başlıyor, düzelince kesiliyor.',
        cozum: 'İçeride tel kopmuş. Kablonun değişmesi gerekir.',
        kim: 'yardim',
        anahtarlar: ['açı', 'eğince', 'gidip gel'],
      },
    ],
    saat: [
      {
        baslik: 'Şarj olmuyor ya da kırmızı şimşek çıkıyor',
        belirti: 'Saat şarj kablosunda şarj olmuyor ya da ekranda kırmızı şimşek görünüyor.',
        cozum: 'Saatin arkasını ve şarj diskini kuru bezle temizle, başka bir adaptörle dene, saati güncelle.',
        kim: 'kendin',
        anahtarlar: ['şarj'],
      },
      {
        baslik: 'Pil hızlı bitiyor',
        belirti: 'Saat bir günü çıkarmıyor.',
        cozum: 'Saati ve iPhone\'u güncelle, gereksiz bildirimleri kapat. Pil yıpranmışsa değişim gerekir.',
        kim: 'kendin',
        anahtarlar: ['pil', 'batarya', 'çabuk bit'],
      },
      {
        baslik: 'Ekranın kalkması',
        belirti: 'Ekran gövdeden ayrılıyor; bu çoğunlukla şişen pilin işaretidir.',
        cozum: 'Saati kullanma ve şarj etme; servise götür.',
        kim: 'usta',
        anahtarlar: ['şiş', 'kalk', 'kabar'],
      },
    ],
  },
  samsung: {
    telefon: [
      {
        baslik: '"Nem algılandı" uyarısıyla şarj olmama',
        belirti: 'Şarja takınca su damlası simgesi çıkıyor ve telefon kablolu şarj olmuyor.',
        cozum: 'Telefonu hafifçe salla ve 1-2 saat kurumaya bırak. Girişe hiçbir şey sokma. Bu sırada kablosuz şarj kullanılabilir. Telefon ıslanmadıysa uyarı kirli ya da oksitlenmiş girişten olabilir.',
        kim: 'kendin',
        anahtarlar: ['nem', 'su damla', 'ıslan', 'şarj girişi'],
      },
      {
        baslik: 'Ekranda yeşil ya da pembe çizgi',
        belirti: 'Ekranda dikey bir renkli çizgi beliriyor; bazen darbe ya da ısıdan sonra çıkar.',
        cozum: 'Yazılımla düzelmez, ekran değişimi gerekir. Önce garanti durumunu kontrol et.',
        kim: 'usta',
        anahtarlar: ['çizgi', 'yeşil', 'pembe'],
      },
      {
        baslik: 'Kırık ekran',
        belirti: 'Düşme sonrası camda çatlak ya da dokunmatik bazı yerlerde çalışmıyor.',
        cozum: 'Ekran değişimi gerekir. Kendin açmaya çalışma.',
        kim: 'usta',
        anahtarlar: ['kırık', 'kırıl', 'çatla', 'cam'],
      },
      {
        baslik: 'Şarj girişinde toz',
        belirti: 'Kablo gevşek oturuyor, şarj gidip geliyor.',
        cozum: 'Telefonu kapatıp girişi plastik kürdan ya da yumuşak fırçayla temizle.',
        kim: 'kendin',
        anahtarlar: ['gevşek', 'temassız', 'giriş'],
      },
      {
        baslik: 'Yıpranmış batarya',
        belirti: 'Şarj çabuk bitiyor, telefon ısınıyor.',
        cozum: 'Batarya değişimi ustaya bırakılır. Arka kapak kalkıyorsa batarya şişmiş olabilir; kullanma.',
        kim: 'usta',
        anahtarlar: ['batarya', 'pil', 'çabuk bit', 'şiş'],
      },
    ],
    kulaklik: [
      {
        baslik: 'Tek Galaxy Buds şarj olmuyor',
        belirti: 'Kulaklıklardan biri kutuda şarj olmuyor.',
        cozum: 'Kulaklıktaki ve kutudaki temas noktalarını kontrol et; ter ya da nem varsa tamamen kurut, kuru bezle sil. Kulaklığı kutuya koyup kapağı kapat, 10 saniye sonra çıkar.',
        kim: 'kendin',
        anahtarlar: ['şarj olmuyor', 'tek kulak', 'tek taraf', 'bir taraf', 'temas'],
      },
      {
        baslik: 'Kutu şarj olmuyor',
        belirti: 'Kutuya kablo takınca ışık yanmıyor.',
        cozum: 'Kutunun girişini yumuşak bir fırçayla temizle. Sıvı ve basınçlı hava kullanma, içine metal bir şey sokma.',
        kim: 'kendin',
        anahtarlar: ['kutu', 'kutunun'],
      },
      {
        baslik: 'Bağlantı kopuyor',
        belirti: 'Ses gidip geliyor ya da bir kulaklık bağlanmıyor.',
        cozum: 'Galaxy Wearable uygulamasından kulaklığı sıfırla ve yeniden eşleştir.',
        kim: 'kendin',
        anahtarlar: ['bağlan', 'eşleş', 'kopuyor'],
      },
    ],
    saat: [
      {
        baslik: 'Saat şarj olmuyor',
        belirti: 'Saat şarj tabanında şarj olmuyor ya da açılmıyor.',
        cozum: 'Saatin altındaki terminallerdeki teri ve tozu kuru bezle temizle, saati tabanın ortasına oturt, Samsung onaylı şarj aleti kullan.',
        kim: 'kendin',
        anahtarlar: ['şarj', 'açılmıyor'],
      },
      {
        baslik: 'Ekran karanlık görünüyor',
        belirti: 'Saat çalışıyor ama ekranda görüntü yok.',
        cozum: 'Galaxy Wearable uygulamasındaki erişilebilirlik ayarlarından "koyu ekran" seçeneğini kapat.',
        kim: 'kendin',
        anahtarlar: ['karanlık', 'görüntü yok'],
      },
      {
        baslik: 'Güncelleme sonrası bağlantı sorunu',
        belirti: 'Saat telefona bağlanmıyor ya da bildirimler gelmiyor.',
        cozum: 'Telefonu ve saati yeniden başlat, Galaxy Wearable uygulamasını güncelle, gerekirse yeniden eşleştir.',
        kim: 'kendin',
        anahtarlar: ['bağlan', 'bildirim', 'eşleş'],
      },
    ],
  },
  xiaomi: {
    telefon: [
      {
        baslik: 'Hayalet dokunma',
        belirti: 'Ekran kendi kendine basıyor ya da bazı yerlerde dokunmaya tepki vermiyor.',
        cozum: 'Ekran koruyucuyu çıkarıp dene ve orijinal şarj aletini kullan; Xiaomi, yan sanayi şarj aletlerinin dokunmatikte parazit yapabildiğini belirtiyor. Düzelmezse dokunmatik panel değişir.',
        kim: 'yardim',
        anahtarlar: ['dokunmatik', 'kendi kendine', 'hayalet', 'basıyor'],
      },
      {
        baslik: 'Kırık ekran',
        belirti: 'Düşme sonrası camda çatlak ya da dokunmatik bazı yerlerde çalışmıyor.',
        cozum: 'Ekran değişimi gerekir. Kendin açmaya çalışma.',
        kim: 'usta',
        anahtarlar: ['kırık', 'kırıl', 'çatla', 'cam'],
      },
      {
        baslik: 'Şarjda aşırı ısınma',
        belirti: 'Hızlı şarj sırasında telefon çok ısınıyor.',
        cozum: 'Şarjdayken oyun oynama, telefonu serin bir yerde ve kılıfsız şarj et, orijinal adaptör kullan.',
        kim: 'kendin',
        anahtarlar: ['ısın', 'sıcak'],
      },
      {
        baslik: 'Yavaş ya da kesik şarj',
        belirti: 'Şarj çok yavaş ya da gidip geliyor.',
        cozum: 'Önce orijinal kablo ve adaptörle dene, girişi plastik kürdanla temizle.',
        kim: 'kendin',
        anahtarlar: ['yavaş', 'kesik', 'şarj girişi', 'gevşek'],
      },
      {
        baslik: 'Yıpranmış batarya',
        belirti: 'Şarj çabuk bitiyor, telefon kendiliğinden kapanıyor.',
        cozum: 'Batarya değişimi ustaya bırakılır.',
        kim: 'usta',
        anahtarlar: ['batarya', 'pil', 'kapanıyor', 'çabuk bit'],
      },
    ],
    scooter: [
      {
        baslik: 'Lastik iniyor, iç ve dış lastik sürtünüyor',
        belirti: 'Şişirmeli lastiklerde zamanla hava kaçar; lastik yumuşar ve çabuk aşınır.',
        cozum: 'Lastik basıncını ayda bir, kılavuzdaki değere göre kontrol et. Patlamışsa iç lastik değişir.',
        kim: 'yardim',
        anahtarlar: ['lastik', 'patla', 'iniyor'],
      },
      {
        baslik: 'Katlama mekanizması gevşek',
        belirti: 'Direk sürüşte sallanıyor ya da katlama kolu boşta.',
        cozum: 'Katlıyken katlama kolunun somunları kılavuza göre sıkılır. Scooter\'a iki kişi binme; katlama kancasını zorlar.',
        kim: 'yardim',
        anahtarlar: ['katla', 'salla', 'gidon', 'boşluk'],
      },
      {
        baslik: 'Hata kodu (fren ya da gaz sensörü)',
        belirti: 'Ekranda hata kodu çıkıyor, scooter hızlanmıyor.',
        cozum: 'Çoğunlukla fren kolu ya da gaz kolu sensörünün kablosundan kaynaklanır. Elektronik kısma ustası baksın.',
        kim: 'usta',
        anahtarlar: ['hata', 'kod', 'hızlanmıyor', 'gaz'],
      },
    ],
  },
  huawei: {
    saat: [
      {
        baslik: 'Saat şarj tabanına oturmuyor',
        belirti: 'Saat tabana tam yapışmıyor, şarj başlamıyor ya da kesiliyor.',
        cozum: 'Saati tabandaki temas noktalarıyla hizala, iki taraftaki temas noktalarını kuru bezle temizle. Taban yıprandıysa orijinal tabanla değiştir.',
        kim: 'kendin',
        anahtarlar: ['şarj', 'taban', 'oturmuyor'],
      },
      {
        baslik: 'Kablosuz şarjda kesinti ve ısınma',
        belirti: 'Başka marka kablosuz şarj aletinde saat ısınıyor ya da şarj kesiliyor.',
        cozum: 'Huawei\'nin kendi şarj aletini kullan.',
        kim: 'kendin',
        anahtarlar: ['kablosuz', 'ısın'],
      },
      {
        baslik: 'Pil çabuk bitiyor',
        belirti: 'Saat eskisi kadar dayanmıyor.',
        cozum: 'Saati güncelle, sürekli açık ekranı kapat. Pil yıpranmışsa değişimi servise bırak.',
        kim: 'kendin',
        anahtarlar: ['pil', 'batarya', 'çabuk bit'],
      },
    ],
  },
  sony: {
    kulaklik: [
      {
        baslik: 'Kafa bandında ya da menteşede çatlama',
        belirti: 'Kulak kapağının kafa bandına bağlandığı yer çatlıyor ya da kırılıyor (WH-1000XM4 ve XM5\'te bilinen sorun).',
        cozum: 'Kafa bandını kulak kapaklarından değil bandın kendisinden tutarak ayarla. Kırılmışsa menteşe parçası değişir.',
        kim: 'yardim',
        anahtarlar: ['menteşe', 'kafa band', 'çatla', 'kırıl'],
      },
      {
        baslik: 'Yıpranmış kulak yastığı',
        belirti: 'Yastık kabuğu soyuluyor ya da yırtılmış.',
        cozum: 'Yedek yastık takılır; çoğu model alet gerektirmez.',
        kim: 'kendin',
        anahtarlar: ['yastık', 'soyul', 'yırt'],
      },
      {
        baslik: 'Dokunmatik kontrol tepki vermiyor',
        belirti: 'Kulak kapağına dokununca ses ya da şarkı değişmiyor.',
        cozum: 'Kulaklığı kapatıp aç, uygulamadan sıfırla ve güncelle.',
        kim: 'kendin',
        anahtarlar: ['dokunmatik', 'kontrol', 'tepki'],
      },
    ],
  },
}

const MARKA_ESLER = {
  apple: 'apple', iphone: 'apple', airpods: 'apple', beats: 'apple',
  samsung: 'samsung', galaxy: 'samsung',
  xiaomi: 'xiaomi', redmi: 'xiaomi', poco: 'xiaomi', mi: 'xiaomi',
  huawei: 'huawei', honor: 'huawei',
  sony: 'sony',
}

const kucuk = (m) => (m ?? '').toLocaleLowerCase('tr-TR')

function markaAnahtari(marka) {
  const ilk = kucuk(marka).split(/[\s-]+/)[0]
  return MARKA_ESLER[ilk] ?? null
}

// "Diğer" kategorisinde akıllı saatler ayrı listeyle gösterilir
function turAnahtari(teshis) {
  if (teshis.kategori !== 'diger') return GENEL[teshis.kategori] ? teshis.kategori : 'diger'
  const metin = kucuk(`${teshis.esya} ${teshis.model ?? ''}`)
  return /saat|watch|band|bileklik/.test(metin) ? 'saat' : 'diger'
}

/**
 * Teşhise uyan sık sorunlar.
 * @returns {{ baslik: string, ozel: boolean, sorunlar: Array, uyusan: number } | null}
 */
export function genelSorunlar(teshis) {
  if (!teshis || teshis.fotografUygun === false) return null
  const tur = turAnahtari(teshis)
  const anahtar = markaAnahtari(teshis.marka !== 'Bilinmiyor' ? teshis.marka : '')
  const ozelListe = anahtar ? MARKALAR[anahtar]?.[tur] : null
  const sorunlar = ozelListe ?? GENEL[tur]
  if (!sorunlar) return null

  const markaAdi = teshis.marka?.trim()
  const baslik = ozelListe
    ? `${markaAdi} ${MARKA_TUR_ADLARI[tur] ?? TUR_ADLARI[tur]} sık görülen sorunlar`
    : `${TUR_ADLARI[tur].charAt(0).toLocaleUpperCase('tr-TR')}${TUR_ADLARI[tur].slice(1)} sık görülen sorunlar`

  // Teşhis edilen arıza hangi maddeye benziyor? En çok kelimesi geçen madde (eşitlikte üstteki)
  const arizaMetni = kucuk(`${teshis.ariza ?? ''}`)
  let uyusan = -1
  let enCok = 0
  sorunlar.forEach((s, i) => {
    const sayi = s.anahtarlar.filter((k) => arizaMetni.includes(k)).length
    if (sayi > enCok) {
      enCok = sayi
      uyusan = i
    }
  })

  return { baslik, ozel: Boolean(ozelListe), sorunlar, uyusan }
}
