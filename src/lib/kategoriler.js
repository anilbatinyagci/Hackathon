// Eşya kategorilerinin ekranda görünen adları. Kimlikler: docs/SOZLESMELER.md, 1. bölüm.
export const KATEGORI_ADLARI = {
  telefon: 'Telefon',
  kulaklik: 'Kulaklık',
  'sarj-kablosu': 'Şarj kablosu',
  'sarj-adaptoru': 'Şarj adaptörü',
  bisiklet: 'Bisiklet',
  scooter: 'Elektrikli scooter',
  diger: 'Diğer',
}

export const kategoriAdi = (kimlik) => KATEGORI_ADLARI[kimlik] ?? KATEGORI_ADLARI.diger

// Ana sayfadaki kategori kutularından teşhise gelince açıklama alanında görünen örnekler
export const KATEGORI_ORNEKLERI = {
  telefon: 'Örnek: Şarj kablosunu takınca şarj olmuyor, kablo gevşek oturuyor.',
  kulaklik: 'Örnek: Sol kulaklıktan ses gelmiyor, kutunun ışığı yanmıyor.',
  'sarj-kablosu': 'Örnek: Kablo fişin dibinden kırılmış, ancak eğince şarj ediyor.',
  'sarj-adaptoru': 'Örnek: Adaptör çok ısınıyor ve bazen şarj kesiliyor.',
  bisiklet: 'Örnek: Arka lastik sürekli iniyor, zincir vites değiştirirken atıyor.',
  scooter: 'Örnek: Fren zayıf tutuyor, gidonda hafif boşluk var.',
  diger: 'Örnek: Akıllı saatin kayışı kopmuş, düğmesi basılı kalıyor.',
}
