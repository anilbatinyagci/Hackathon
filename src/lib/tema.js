// Açık / koyu tema. Seçim tarayıcıda saklanır; seçilmemişse cihazın teması kullanılır.
// İlk boyamadan önce index.html'deki küçük betik de aynı anahtarı okur (beyaz yanıp sönme olmasın).
import { useEffect, useState } from 'react'

const ANAHTAR = 'onar.tema'
const RENKLER = { acik: '#0b7a55', koyu: '#0c1612' }

function baslangicTemasi() {
  try {
    const kayitli = localStorage.getItem(ANAHTAR)
    if (kayitli === 'acik' || kayitli === 'koyu') return kayitli
  } catch {
    // depolama kapalıysa cihaz teması
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'koyu' : 'acik'
}

function uygula(tema) {
  const kok = document.documentElement
  kok.dataset.tema = tema
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', RENKLER[tema])
}

export function useTema() {
  const [tema, setTema] = useState(baslangicTemasi)

  useEffect(() => uygula(tema), [tema])

  const degistir = () => {
    const yeni = tema === 'koyu' ? 'acik' : 'koyu'
    const kok = document.documentElement
    // Renkler yumuşakça geçsin (sadece düğmeye basınca, sayfa açılışında değil)
    kok.classList.add('tema-gecisi')
    setTimeout(() => kok.classList.remove('tema-gecisi'), 450)
    try {
      localStorage.setItem(ANAHTAR, yeni)
    } catch {
      // saklanamazsa sadece bu sekmede geçerli
    }
    setTema(yeni)
  }

  return { tema, degistir }
}
