// Seçilen ya da çekilen fotoğrafı yapay zekaya göndermeden önce küçültür.
// Telefon fotoğrafları 5-10 MB olabilir; küçültünce hem hızlı gider hem de
// sunucunun istek sınırına takılmaz.

const EN_BUYUK_KENAR = 1280
const KALITE = 0.82
const EN_BUYUK_DOSYA_MB = 25

export class GorselHatasi extends Error {}

export async function fotografiHazirla(dosya) {
  if (!dosya) throw new GorselHatasi('Fotoğraf seçilmedi.')
  if (!dosya.type.startsWith('image/')) {
    throw new GorselHatasi('Bu dosya bir fotoğraf değil. Lütfen bir fotoğraf seç.')
  }
  if (dosya.size > EN_BUYUK_DOSYA_MB * 1024 * 1024) {
    throw new GorselHatasi(`Fotoğraf çok büyük. En fazla ${EN_BUYUK_DOSYA_MB} MB olabilir.`)
  }

  let resim
  try {
    resim = await createImageBitmap(dosya, { imageOrientation: 'from-image' })
  } catch {
    throw new GorselHatasi(
      'Bu fotoğraf açılamadı. Farklı bir fotoğraf dene ya da kameranın ayarından fotoğraf biçimini "En uyumlu" (JPEG) yap.',
    )
  }

  const oran = Math.min(1, EN_BUYUK_KENAR / Math.max(resim.width, resim.height))
  const genislik = Math.round(resim.width * oran)
  const yukseklik = Math.round(resim.height * oran)

  const tuval = document.createElement('canvas')
  tuval.width = genislik
  tuval.height = yukseklik
  tuval.getContext('2d').drawImage(resim, 0, 0, genislik, yukseklik)
  resim.close()

  const dataUrl = tuval.toDataURL('image/jpeg', KALITE)
  return {
    dataUrl, // ekranda göstermek için
    base64: dataUrl.slice(dataUrl.indexOf(',') + 1), // sunucuya göndermek için
    mimeType: 'image/jpeg',
    genislik,
    yukseklik,
  }
}
