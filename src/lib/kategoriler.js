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
