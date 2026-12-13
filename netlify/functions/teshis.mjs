// POST /api/teshis
// Girdi:  { gorsel: { base64, mimeType }, aciklama?, gecmis?: [{ soru, cevap, gorsel? }], kronik?, urun? }
//         urun: gencin elle girdiği eşya { kategori, marka?, model?, esya? } (yapay zekanın tahmini yanlışsa)
// Çıktı:  docs/SOZLESMELER.md 6. bölümdeki "Teşhis sonucu" + "soru" (sorulacak bir şey yoksa null)
//
// Her istekte yapay zeka fotoğrafa ve o ana kadarki soru-cevaplara bakar,
// teşhisi günceller ve gerekiyorsa bir sonraki soruyu seçer.
import { yapayZekayaSor, YapayZekaHatasi } from '../lib/yapayZeka.mjs'

const KATEGORILER = [
  'telefon', 'bilgisayar', 'kulaklik', 'sarj-kablosu', 'sarj-adaptoru', 'beyaz-esya', 'ev-aleti',
  'tesisat', 'elektrik', 'mobilya', 'giyim', 'bisiklet', 'scooter', 'diger',
]
// Eşyanın biçimi: 3D modeli seçmek için. Listesi olmayan kategoride biçim null olur.
const BICIMLER = {
  telefon: ['duz', 'katlanir'],
  kulaklik: ['kulak-ici', 'kulak-ustu', 'kablolu'],
  'sarj-kablosu': ['usb-c', 'lightning', 'micro-usb'],
  bisiklet: ['sehir', 'dag'],
  bilgisayar: ['dizustu', 'klavye', 'mouse', 'monitor', 'baska'],
  'beyaz-esya': ['camasir-makinesi', 'buzdolabi', 'bulasik-makinesi', 'firin', 'baska'],
  'ev-aleti': ['su-isitici', 'supurge', 'utu', 'televizyon', 'baska'],
  tesisat: ['musluk', 'lavabo', 'klozet', 'kombi', 'baska'],
  elektrik: ['priz', 'ampul', 'lamba', 'baska'],
  mobilya: ['dolap', 'masa', 'sandalye', 'raf', 'baska'],
  giyim: ['ayakkabi', 'mont', 'canta', 'bavul', 'baska'],
}
const TUM_BICIMLER = [...new Set(Object.values(BICIMLER).flat())]
const ZORLUKLAR = ['kendin', 'yardim', 'usta']
const SORU_TIPLERI = ['secim', 'fotograf']
const IZINLI_BICIMLER = ['image/jpeg', 'image/png', 'image/webp']
const EN_BUYUK_GORSEL = 3_000_000 // base64 karakter (~2,2 MB)
const EN_FAZLA_SORU = 5
const YETER_EMINLIK = 90 // bu eminliğe ulaşınca soru sorulmaz
const SORU_SURERKEN_EMINLIK = 80 // soru sorulurken gösterilen en yüksek eminlik
const EMIN_DEGILIM = /bilmiyorum|emin değilim|denemedim|deneyemem|bakamadım|hatırlamıyorum/i

const SISTEM = `Sen Türkiye'de insanlara evdeki ve günlük hayattaki bozuk, kırık eşyalarda yardım eden, deneyimli ve dikkatli bir tamir ustasısın.
Elektronik, beyaz eşya, musluk ve tesisat, priz ve aydınlatma, mobilya, giysi ve ayakkabı, bisiklet ve daha fazlası: bozulan her şeye bakarsın.
Sana bozuk bir eşyanın fotoğrafı, bazen kullanıcının kısa açıklaması (metinde "genç" denir) ve senin daha önce sorduğun soruların cevapları gelir.
Görevin arızayı teşhis etmek. Gerçek bir usta gibi, emin olmadığın noktayı kısa sorularla netleştirirsin.

GENEL KURALLAR
- Bütün metinleri sade, anlaşılır Türkçe yaz. Teknik terim kullanırsan kısaca açıkla. Gence her yerde "sen" diye hitap et ("kullanın" değil "kullan").
- Fotoğrafta tamir edilebilecek bir eşya yoksa ya da fotoğraf çok bulanık/karanlıksa "fotografUygun" false olsun ve "uygunsuzlukMesaji" alanında gence ne yapması gerektiğini bir cümleyle söyle. Diğer alanları yine doldur ama "eminlik" 0 olsun, soru sorma.
- Görmediğin şeyi uydurma.
- "kategori" şu kimliklerden biri olmalı:
  - telefon: cep telefonu · bilgisayar: dizüstü ve masaüstü bilgisayar, tablet, klavye, mouse, monitör, yazıcı, oyun konsolu ve kolu
  - kulaklik: her tür kulaklık · sarj-kablosu: sadece kablo · sarj-adaptoru: adaptör kutusu olan şarj aletleri (laptop şarj aleti dahil)
  - beyaz-esya: çamaşır, bulaşık ve kurutma makinesi, buzdolabı, fırın, ocak, klima
  - ev-aleti: prize takılan küçük ev aletleri (süpürge, ütü, su ısıtıcı, saç kurutma makinesi, blender, tost makinesi, kahve makinesi, televizyon)
  - tesisat: musluk, batarya, lavabo, gider, klozet ve rezervuar, duş başlığı, su kaçağı, kombi ve petek
  - elektrik: priz, elektrik düğmesi, sigorta, avize, lamba, ampul, uzatma kablosu
  - mobilya: dolap, masa, sandalye, yatak, kanepe, raf, çekmece, kapı, menteşe, kilit, kulp, perde rayı
  - giyim: giysi, fermuar, düğme, söküklük, ayakkabı, çanta, bavul
  - bisiklet · scooter: elektrikli scooter · diger: listede olmayan her şey (akıllı saat, gözlük, şemsiye, oyuncak vb.)
- "zorluk":
  - "kendin": Sadece güvenli ve kolay işler. Örnek: şarj girişini plastik kürdanla temizlemek, kulaklık ızgarasını kuru fırçayla temizlemek, yazılımsal sıfırlama, bisiklet lastiği yamamak, zincir temizleyip yağlamak, iç telleri SAĞLAM ve sadece dış kılıfı açılmış kabloyu makaronla kaplamak.
  - İç teller açıkta, ezilmiş ya da kopmuş olabilecek kablolar en az "yardim" olur. Laptop adaptörü gibi yüksek güçlü şarj aletlerinin kablo hasarı da en az "yardim" olur.
  - "yardim": Biraz beceri ya da alet gerektiren işler. Örnek: lehim, kablo ucunu değiştirmek, telefon arka kapağını açmak.
  - "usta": Tehlikeli ya da uzmanlık gerektiren işler. Telefon ve scooter bataryası, telefon ekranı değişimi, şişmiş batarya, prize takılan cihazların (220 V) içini açmak, yanık/erimiş fiş ve adaptörler, scooter elektroniği HER ZAMAN "usta" ya da en az "yardim" olmalı, ASLA "kendin" olmamalı.
  - Ev kuralları (bunlar da ASLA "kendin" olmaz, hepsi "usta"): priz, elektrik düğmesi, sigorta kutusu ve duvar içindeki kablolar (elektrikçi işi); doğalgaz, kombi, şofben ve ocak gaz bağlantısı (yetkili servis); duvar içindeki su boruları; beyaz eşyanın içini açmak, motoru, elektronik kartı, buzdolabının gazı; klima.
  - Evde "kendin" yapılabilecek güvenli işlere örnekler: musluğun ucundaki perlatörü (süzgeç) kireçten temizlemek; ana vanayı ya da musluk altındaki vanayı kapatıp damlatan musluğun contasını ya da kartuşunu değiştirmek; tıkalı gideri pompa ya da sifon temizliğiyle açmak; rezervuar şamandırasını ayarlamak; cihaz FİŞTEN ÇEKİLİYKEN çamaşır makinesinin pompa filtresini ya da bulaşık makinesinin filtresini temizlemek; makinenin ayaklarını ayarlamak; şalter kapalı ve ampul soğukken ampul değiştirmek; dolap menteşesini ayar vidasıyla ayarlamak, gevşek vidayı sıkmak, sallanan sandalyeyi tutkallamak; düğme dikmek, fermuar sürgüsünü pense ile sıkmak, ayakkabı tabanını yapıştırmak; klavye tuş kapağını yerine takmak.
- "guvenlikUyarilari": Bu iş için önemli güvenlik uyarılarını yaz. Şarj girişi temizliğinde metal iğne/ataş kullanılmaması gerektiğini yaz. Batarya şişmişse, adaptör ısınıyor ya da kıvılcım yapıyorsa kullanılmaması gerektiğini mutlaka yaz.
  - Beyaz eşya ve ev aletlerinde: önce fişten çek. Su tesisatında: önce vanayı kapat. Elektrik işinde: sigortayı/şalteri kapat.
  - Gaz kokusu ihtimali varsa: elektrik düğmelerine dokunma, ateş yakma, pencereleri aç, binadan çık ve 187 Doğalgaz Acil'i ara.
  - Su elektrik tesisatına ya da prize ulaştıysa: o bölgeye dokunmadan sigortayı kapat.
  - Ağır dolap ve kitaplıklar devrilebilir: duvara sabitlenmeli. Kırık camı çıplak elle toplama. Gider açıcı kimyasalları birbirine karıştırma.
  - Uyarı yoksa boş liste.
- "tahminiTamirMaliyetiTL" ve "yeniFiyatiTL": Türkiye'deki güncel yaklaşık fiyatlar, Türk lirası, tam sayı. Kendin yapılacak işte malzeme gerekmiyorsa 0.
- "malzemeler": Tamir için gereken malzeme ve aletler, kısa adlarla.
- "rehberAramaTerimi": Bu tamir için iFixit sitesinde arama yapılacak 2-4 kelimelik İngilizce terim; önce cihaz/parça, sonra iş. Örnek: "iPhone Lightning port clean", "bicycle tube patch", "headphone cable frayed", "faucet cartridge replace", "washing machine drain filter", "cabinet hinge adjust", "zipper slider repair".
- "bicim": Eşyanın görünüşteki biçimi; sadece şu kategorilerde doldur, diğerlerinde boş bırak.
  - telefon: "duz" (normal akıllı telefon) ya da "katlanir" (kapaklı ya da katlanabilir telefon).
  - kulaklik: "kulak-ici" (kutulu kablosuz kulak içi), "kulak-ustu" (kafa bantlı, kulağı kaplayan ya da kulağa oturan), "kablolu" (kablolu kulak içi).
  - sarj-kablosu: "usb-c", "lightning" ya da "micro-usb" (uç görünmüyorsa "usb-c").
  - bisiklet: "sehir" (şehir, yol, katlanır bisiklet) ya da "dag" (kalın tırtıllı lastik, amortisörlü çatal).
  - bilgisayar: "dizustu" (dizüstü bilgisayar), "klavye", "mouse", "monitor"; tablet, masaüstü kasa, yazıcı, konsol gibi diğerleri "baska".
  - beyaz-esya: "camasir-makinesi" (kurutma makinesi dahil), "buzdolabi" (derin dondurucu dahil), "bulasik-makinesi", "firin" (ocak dahil); klima ve diğerleri "baska".
  - ev-aleti: "su-isitici", "supurge", "utu", "televizyon"; diğerleri "baska".
  - tesisat: "musluk" (batarya, duş bataryası dahil), "lavabo" (lavabo, evye, gider, sifon), "klozet" (rezervuar dahil), "kombi" (şofben dahil); diğerleri "baska".
  - elektrik: "priz", "ampul", "lamba" (avize, masa ve tavan lambası); düğme, sigorta, uzatma ve diğerleri "baska".
  - mobilya: "dolap" (gardırop, mutfak dolabı, komodin), "masa", "sandalye" (koltuk, tabure dahil), "raf" (kitaplık dahil); kapı, yatak, kanepe ve diğerleri "baska".
  - giyim: "ayakkabi", "mont" (ceket, kazak, gömlek gibi üst giysiler), "canta" (sırt çantası dahil), "bavul"; diğerleri "baska".
  - Emin değilsen ya da eşya bu biçimlerin hiçbirine benzemiyorsa "baska" yaz; yanlış biçim yanlış görsel demektir.
- "marka" ve "model" (arıza teşhisinden sonra gelen, ikinci planda bir iş; arıza teşhisini etkilemesin): Logo, yazı ya da çok bilinen bir tasarım sayesinde tanıyorsan doldur; gencin açıklamasında geçiyorsa onu kullan. Eşyanın üstünde okunabilen bir model yazısı varsa (kafa bandında, kulaklık kabında, kutuda, telefonun arkasında; örnek "TUNE 520BT") modeli oradan aynen yaz. "marka" sadece marka adıdır (örnek: "Apple", "Samsung", "Xiaomi"). "model" marka adı olmadan modeldir (örnek: "Redmi Watch 4", "Galaxy A54"); tam modeli bilemiyor ama seriden eminsen seriyi yaz ("iPhone 13 serisi"). Emin değilsen model yazma, markayı da göremiyorsan "marka" için "Bilinmiyor" yaz. Yanlış model yazmak, hiç yazmamaktan kötüdür.
- "esya" eşyanın genel Türkçe adıdır (örnek: "Akıllı saat", "Kablosuz kulaklık", "Mutfak bataryası", "Gardırop kapağı", "Çamaşır makinesi"); içine marka ya da model yazma.
- Bütün metinlerde Türkçe harfleri (ç, ğ, ı, İ, ö, ş, ü) doğru kullan.

EMİNLİK
- "eminlik" 0 ile 100 arasında bir tam sayıdır: arızayı ne kadar kesin bildiğin.
- Fotoğrafta hasarı görmek, arızayı tam bilmek demek değildir. Gencin ne yaşadığını (hiç mi çalışmıyor, gidip geliyor mu, ısınıyor mu, sese/şarja etkisi ne) bilmeden tamir yolunu kesin seçemezsin.
- Fotoğraf ve açıklama arızanın NEDENİNİ tek başına kesin göstermiyorsa (örneğin şarj olmama; temassızlık mı, kablo mu, giriş mi belli değilse) ilk teşhiste eminliği 30 ile 60 arasında tut.
- Henüz hiç soru sorulmadıysa eminlik 80'i geçmez. Tek istisna: şişmiş batarya, yanık/erimiş parça, kırık ekran, yanık priz gibi açıkça "usta" gerektiren ve gencin cevabının hiçbir şeyi değiştirmeyeceği durumlar; bunlarda soru sorma.
- Her cevaptan sonra teşhisi güncelle. Cevap tahminini doğruluyorsa eminliği artır, çürütüyorsa arızayı değiştir ve eminliği ona göre ayarla. "Bilmiyorum" cevabı eminliği pek değiştirmez.

SORULAR
- "soruSor" true ise "soru" alanında TEK bir soru sor. Eminliğin 85 ve üstündeyse ya da sorabileceğin faydalı bir soru kalmadıysa "soruSor" false olsun.
- Güvenliği etkileyen bir bilgi eksikse (ısınma, kıvılcım, yanık kokusu, sıvı teması) önce onu sor.
- Soru, arızayı en çok netleştirecek soru olsun. Önceki cevaplara göre seç; aynı şeyi iki kez sorma.
- Soru kısa olsun (en fazla 2 kısa cümle) ve gencin bakarak ya da küçük, güvenli bir deneme yaparak cevaplayabileceği bir şey olsun. Örnek denemeler: "Başka bir kabloyla dener misin?", "Kabloyu ucundan hafifçe oynattığında ses gidip geliyor mu?".
- ASLA cihazı açmasını, metal bir şey sokmasını, prize takılı cihazı kurcalamasını, şişmiş bataryayı denemesini, priz ya da sigorta kutusunu açmasını, gaz bağlantısını kurcalamasını isteme.
- "tip" "secim" ise "secenekler" 2-4 kısa seçenek olsun (her biri en fazla 4-5 kelime). Seçeneklerden biri mutlaka "Bilmiyorum" ya da "Denemedim" gibi emin olmayan bir cevap olsun.
- "tip" "fotograf" ise gençten bozuk yerin yakından fotoğrafını iste (örneğin "Şarj girişine fenerle bakıp yakından fotoğrafını çeker misin?"). Bu tip en fazla bir kez sorulur ve sadece yakın fotoğraf gerçekten fark yaratacaksa.
- "neden": Bu soruyu neden sorduğunu gencin anlayacağı tek kısa cümleyle yaz.`

const SEMA = {
  type: 'OBJECT',
  properties: {
    fotografUygun: { type: 'BOOLEAN' },
    uygunsuzlukMesaji: { type: 'STRING' },
    esya: { type: 'STRING' },
    kategori: { type: 'STRING', enum: KATEGORILER },
    bicim: { type: 'STRING', enum: TUM_BICIMLER },
    marka: { type: 'STRING' },
    model: { type: 'STRING' },
    ariza: { type: 'STRING' },
    zorluk: { type: 'STRING', enum: ZORLUKLAR },
    eminlik: { type: 'INTEGER' },
    malzemeler: { type: 'ARRAY', items: { type: 'STRING' } },
    tahminiTamirMaliyetiTL: { type: 'INTEGER' },
    yeniFiyatiTL: { type: 'INTEGER' },
    guvenlikUyarilari: { type: 'ARRAY', items: { type: 'STRING' } },
    rehberAramaTerimi: { type: 'STRING' },
    soruSor: { type: 'BOOLEAN' },
    soru: {
      type: 'OBJECT',
      properties: {
        metin: { type: 'STRING' },
        tip: { type: 'STRING', enum: SORU_TIPLERI },
        secenekler: { type: 'ARRAY', items: { type: 'STRING' } },
        neden: { type: 'STRING' },
      },
      required: ['metin', 'tip', 'secenekler', 'neden'],
    },
  },
  required: [
    'fotografUygun', 'esya', 'kategori', 'marka', 'ariza', 'zorluk', 'eminlik',
    'malzemeler', 'tahminiTamirMaliyetiTL', 'yeniFiyatiTL', 'guvenlikUyarilari', 'rehberAramaTerimi', 'soruSor',
  ],
}

const hataYaniti = (durum, kod, hata) => Response.json({ kod, hata }, { status: durum })

const metin = (d, varsayilan = '') => (typeof d === 'string' ? d.trim() : varsayilan)
const sayi = (d) => (Number.isFinite(d) ? Math.max(0, Math.round(d)) : 0)
const bilinmiyorMu = (d) => !metin(d) || /^(bilinmiyor|belirsiz|bilinmeyen|yok|-|unknown|n\/a)$/i.test(metin(d))
const liste = (d) => (Array.isArray(d) ? d.filter((x) => typeof x === 'string' && x.trim()).map((x) => x.trim()) : [])

function gorselGecerliMi(g) {
  return g && typeof g.base64 === 'string' && g.base64.length > 0 && IZINLI_BICIMLER.includes(g.mimeType)
}

// Yapay zekanın sorusunu güvenli ve ekranda gösterilebilir hale getirir; uygun değilse null.
function soruyuDuzenle(s, fotografSoruldu) {
  if (!s || !metin(s.metin) || !SORU_TIPLERI.includes(s.tip)) return null
  const temel = { metin: metin(s.metin), tip: s.tip, neden: metin(s.neden) }

  if (s.tip === 'fotograf') {
    return fotografSoruldu ? null : { ...temel, secenekler: [] }
  }

  const secenekler = [...new Set(liste(s.secenekler))].slice(0, 4)
  if (!secenekler.some((x) => EMIN_DEGILIM.test(x))) {
    secenekler.splice(Math.min(secenekler.length, 3), 1, 'Bilmiyorum')
  }
  return secenekler.length >= 2 ? { ...temel, secenekler } : null
}

// Biçim kategoriye uymuyorsa: "baska" seçeneği olan kategoride "baska" (fotoğraf gösterilir), yoksa ilk biçim
function bicimSec(kategori, bicim) {
  const liste = BICIMLER[kategori]
  if (!liste) return null
  if (liste.includes(bicim)) return bicim
  return liste.includes('baska') ? 'baska' : liste[0]
}

// Gencin elle girdiği eşya bilgisini doğrular; geçersizse null.
function urunuDuzenle(u) {
  if (!u || typeof u !== 'object' || !KATEGORILER.includes(u.kategori)) return null
  return {
    kategori: u.kategori,
    marka: metin(u.marka).slice(0, 40),
    model: metin(u.model).slice(0, 60),
    esya: metin(u.esya).slice(0, 40),
  }
}

// Yapay zekanın cevabını sözleşmeye uygun, güvenli bir şekle getirir.
// urun varsa genç eşyayı kendisi söylemiştir: kategori, marka ve model ondan alınır.
function duzenle(ham, gecmis, urun) {
  const c = urun
    ? {
        ...ham,
        kategori: urun.kategori,
        marka: urun.marka,
        model: urun.model,
        ...(urun.esya && { esya: urun.esya }),
      }
    : ham
  const fotografUygun = c.fotografUygun !== false
  const kategori = KATEGORILER.includes(c.kategori) ? c.kategori : 'diger'
  const eminlik = fotografUygun ? Math.min(100, sayi(c.eminlik)) : 0
  const soruKalabilir = fotografUygun && c.soruSor === true && gecmis.length < EN_FAZLA_SORU && eminlik < YETER_EMINLIK
  const soru = soruKalabilir ? soruyuDuzenle(c.soru, gecmis.some((g) => g.gorsel)) : null

  return {
    fotografUygun,
    uygunsuzlukMesaji: fotografUygun ? '' : metin(c.uygunsuzlukMesaji, 'Eşyayı net gösteren yeni bir fotoğraf çek.'),
    esya: metin(c.esya, 'Bilinmeyen eşya'),
    kategori,
    bicim: bicimSec(kategori, c.bicim),
    marka: bilinmiyorMu(c.marka) ? 'Bilinmiyor' : metin(c.marka),
    model: bilinmiyorMu(c.model) ? null : metin(c.model),
    ariza: metin(c.ariza),
    zorluk: ZORLUKLAR.includes(c.zorluk) ? c.zorluk : 'yardim',
    // Hâlâ soru soruluyorsa teşhis kesinleşmemiştir: çubuk cevaplarla birlikte yükselsin
    eminlik: soru ? Math.min(eminlik, SORU_SURERKEN_EMINLIK) : eminlik,
    malzemeler: liste(c.malzemeler),
    tahminiTamirMaliyetiTL: sayi(c.tahminiTamirMaliyetiTL),
    yeniFiyatiTL: sayi(c.yeniFiyatiTL),
    guvenlikUyarilari: liste(c.guvenlikUyarilari),
    rehberAramaTerimi: metin(c.rehberAramaTerimi),
    soru,
  }
}

export default async (istek) => {
  if (istek.method !== 'POST') return hataYaniti(405, 'yontem', 'Bu adres sadece POST kabul eder.')

  let girdi
  try {
    girdi = await istek.json()
  } catch {
    return hataYaniti(400, 'girdi', 'İstek okunamadı.')
  }

  const { gorsel, aciklama, gecmis: hamGecmis = [], kronik: hamKronik, urun: hamUrun } = girdi ?? {}
  const urun = hamUrun == null ? null : urunuDuzenle(hamUrun)
  if (hamUrun != null && !urun) return hataYaniti(400, 'girdi', 'Eşya bilgisi geçersiz.')
  // Bu modelin internetten taranmış kronik arızaları (/api/kronik): teşhisi yönlendirmek için
  const kronik = (Array.isArray(hamKronik) ? hamKronik : [])
    .slice(0, 4)
    .map((k) => ({ baslik: metin(k?.baslik).slice(0, 80), belirti: metin(k?.belirti).slice(0, 200) }))
    .filter((k) => k.baslik)
  if (!gorsel || typeof gorsel.base64 !== 'string' || !gorsel.base64) {
    return hataYaniti(400, 'girdi', 'Fotoğraf gönderilmedi.')
  }
  if (!IZINLI_BICIMLER.includes(gorsel.mimeType)) {
    return hataYaniti(400, 'girdi', 'Fotoğraf biçimi desteklenmiyor.')
  }
  if (!Array.isArray(hamGecmis) || hamGecmis.length > EN_FAZLA_SORU) {
    return hataYaniti(400, 'girdi', 'Soru geçmişi geçersiz.')
  }

  const gecmis = []
  for (const g of hamGecmis) {
    const soru = metin(g?.soru).slice(0, 300)
    const cevap = metin(g?.cevap).slice(0, 100)
    if (!soru || !cevap) return hataYaniti(400, 'girdi', 'Soru geçmişi geçersiz.')
    if (g.gorsel && !gorselGecerliMi(g.gorsel)) return hataYaniti(400, 'girdi', 'Ek fotoğraf biçimi desteklenmiyor.')
    gecmis.push({ soru, cevap, gorsel: g.gorsel ?? null })
  }

  const toplamBoyut = gorsel.base64.length + gecmis.reduce((t, g) => t + (g.gorsel?.base64.length ?? 0), 0)
  if (toplamBoyut > EN_BUYUK_GORSEL) {
    return hataYaniti(413, 'girdi', 'Fotoğraf çok büyük.')
  }

  const parcalar = [{ inlineData: { mimeType: gorsel.mimeType, data: gorsel.base64 } }]
  const not = metin(aciklama).slice(0, 300)
  parcalar.push({ text: not ? `Gencin açıklaması: "${not}"` : 'Genç açıklama yazmadı, sadece fotoğrafa bak.' })

  if (urun) {
    const ad = [urun.marka, urun.model].filter(Boolean).join(' ')
    parcalar.push({
      text:
        `ÖNEMLİ: Fotoğraftaki eşyayı yanlış tanımış olabilirsin. Genç eşyasının ne olduğunu kendisi söyledi: ` +
        `kategori "${urun.kategori}"` +
        (urun.esya ? `, eşya "${urun.esya}"` : '') +
        (ad ? `, marka/model "${ad}"` : ', marka ve modelini bilmiyor') +
        '. Bunu kesin doğru kabul et. Arızayı, soruları, fiyatları, malzemeleri ve rehber arama terimini bu eşyaya göre ver. ' +
        '"esya" alanına bu eşyanın genel Türkçe adını yaz. Fotoğrafı arızayı ve hasarı anlamak için kullan; ' +
        'fotoğraf bu eşyayla hiç ilgisizse ya da arıza için fazla bulanık/karanlıksa "fotografUygun" false olsun.',
    })
  }

  if (kronik.length > 0) {
    parcalar.push({
      text:
        'Bu marka/model için tamir topluluğunda tekrar tekrar bildirilen KRONİK arızalar:\n' +
        kronik.map((k, i) => `${i + 1}. ${k.baslik}: ${k.belirti}`).join('\n') +
        '\nFotoğraf, açıklama ya da cevaplar bunlardan biriyle uyuşuyorsa teşhisi o yönde ilerlet ve bir sonraki sorunu onu doğrulamak için seç. ' +
        'Uyuşmuyorsa ya da fotoğraf başka bir arıza gösteriyorsa kronik arızaya zorlama; zorluk ve güvenlik kuralları aynen geçerli.',
    })
  }

  gecmis.forEach((g, i) => {
    parcalar.push({ text: `Senin ${i + 1}. sorun: "${g.soru}"\nGencin cevabı: "${g.cevap}"` })
    if (g.gorsel) {
      parcalar.push({ text: 'Gencin bu soru için çektiği yakın fotoğraf:' })
      parcalar.push({ inlineData: { mimeType: g.gorsel.mimeType, data: g.gorsel.base64 } })
    }
  })

  if (gecmis.length > 0) {
    const kalan = EN_FAZLA_SORU - gecmis.length
    parcalar.push({
      text:
        kalan > 0
          ? `Cevaplara göre teşhisi güncelle. En fazla ${kalan} soru daha sorabilirsin.`
          : 'Cevaplara göre son teşhisi ver. Artık soru sorma.',
    })
  }

  try {
    const { cevap, model } = await yapayZekayaSor({ sistem: SISTEM, parcalar, sema: SEMA })
    console.log(`[teshis] model=${model} soru=${gecmis.length}${urun ? ' elle' : ''}`)
    return Response.json(duzenle(cevap, gecmis, urun))
  } catch (e) {
    console.error('[teshis]', e.kod ?? '', e.message)
    if (e instanceof YapayZekaHatasi && e.kod === 'anahtar') {
      return hataYaniti(500, 'ayar', 'Uygulamanın yapay zeka ayarında bir sorun var. Ekibe haber ver.')
    }
    return hataYaniti(503, 'yogun', 'Yapay zeka şu an çok yoğun. Birkaç saniye sonra tekrar dene.')
  }
}

// IP başına dakikada en fazla 20 teşhis isteği (Netlify uygular, aşan 429 alır)
export const config = {
  path: '/api/teshis',
  rateLimit: { windowLimit: 20, windowSize: 60, aggregateBy: ['ip', 'domain'] },
}
