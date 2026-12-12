// Hangi kategori ve biçimin 3D modeli var? (three.js yüklemeden karar vermek için hafif liste)
// Modeli olmayan eşyada 3D yerine gencin kendi fotoğrafı gösterilir: yanlış bir model göstermekten iyidir.
const TEK_MODELLI = new Set(['telefon', 'kulaklik', 'sarj-kablosu', 'sarj-adaptoru', 'bisiklet', 'scooter'])

const BICIMLI = {
  bilgisayar: ['dizustu', 'klavye', 'mouse', 'monitor'],
  'beyaz-esya': ['camasir-makinesi', 'buzdolabi', 'bulasik-makinesi', 'firin'],
  'ev-aleti': ['su-isitici', 'supurge', 'utu', 'televizyon'],
  tesisat: ['musluk', 'lavabo', 'klozet', 'kombi'],
  elektrik: ['priz', 'ampul', 'lamba'],
  mobilya: ['dolap', 'masa', 'sandalye', 'raf'],
  giyim: ['ayakkabi', 'mont', 'canta', 'bavul'],
}

export function modelVar(kategori, bicim) {
  if (TEK_MODELLI.has(kategori)) return true
  return Boolean(BICIMLI[kategori]?.includes(bicim))
}
