// Eşya kategorilerinin ekranda görünen adları. Kimlikler: docs/SOZLESMELER.md, 1. bölüm.
// Sıra, ana sayfadaki kategori ızgarasının sırasıdır.
export const KATEGORI_ADLARI = {
  telefon: 'Telefon',
  bilgisayar: 'Bilgisayar',
  kulaklik: 'Kulaklık',
  'sarj-kablosu': 'Şarj kablosu',
  'sarj-adaptoru': 'Şarj adaptörü',
  'beyaz-esya': 'Beyaz eşya',
  'ev-aleti': 'Küçük ev aleti',
  tesisat: 'Musluk ve tesisat',
  elektrik: 'Priz ve aydınlatma',
  mobilya: 'Mobilya',
  giyim: 'Giysi ve ayakkabı',
  bisiklet: 'Bisiklet',
  scooter: 'Elektrikli scooter',
  diger: 'Diğer',
}

export const kategoriAdi = (kimlik) => KATEGORI_ADLARI[kimlik] ?? KATEGORI_ADLARI.diger

// Ana sayfadaki kategori kutularından teşhise gelince açıklama alanında görünen örnekler
export const KATEGORI_ORNEKLERI = {
  telefon: 'Örnek: Şarj kablosunu takınca şarj olmuyor, kablo gevşek oturuyor.',
  bilgisayar: 'Örnek: Klavyede bir tuş çıktı, mouse bazen çift tıklıyor.',
  kulaklik: 'Örnek: Sol kulaklıktan ses gelmiyor, kutunun ışığı yanmıyor.',
  'sarj-kablosu': 'Örnek: Kablo fişin dibinden kırılmış, ancak eğince şarj ediyor.',
  'sarj-adaptoru': 'Örnek: Adaptör çok ısınıyor ve bazen şarj kesiliyor.',
  'beyaz-esya': 'Örnek: Çamaşır makinesi suyu boşaltmıyor, sıkmada çok sallanıyor.',
  'ev-aleti': 'Örnek: Elektrikli süpürge eskisi gibi çekmiyor, su ısıtıcının içi kireçlenmiş.',
  tesisat: 'Örnek: Mutfak musluğu kapalıyken damlatıyor, lavabo yavaş boşalıyor.',
  elektrik: 'Örnek: Priz gevşek, fiş takılınca oynuyor; tavan lambası yanmıyor.',
  mobilya: 'Örnek: Dolap kapağı sarktı, kapanmıyor; masa sallanıyor.',
  giyim: 'Örnek: Montun fermuarı kayıyor, ayakkabının tabanı açıldı.',
  bisiklet: 'Örnek: Arka lastik sürekli iniyor, zincir vites değiştirirken atıyor.',
  scooter: 'Örnek: Fren zayıf tutuyor, gidonda hafif boşluk var.',
  diger: 'Örnek: Akıllı saatin kayışı kopmuş, şemsiyenin teli kırılmış.',
}
