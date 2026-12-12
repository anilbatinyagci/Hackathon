// Sayfadaki etkileşimli hareketler (Layout her sayfa değişiminde kurar):
// - Kaydırınca belirme: ekranın altında kalan kartlar görünür olunca sırayla yükselir
// - Kartlarda 3B eğilme ve fareyi izleyen yumuşak ışık (sadece fareli cihazlarda)
// - Mıknatıs düğmeler: büyük çağrı düğmeleri fareye hafifçe yaklaşır
// - Üst çubuk: kaydırınca gölgelenir, ince kaydırma ilerleme çizgisi dolar
// "Hareketi azalt" tercihinde hiçbiri çalışmaz.
import { useEffect } from 'react'

const BELIR = [
  '.card',
  '.ana-kategori',
  '.ana-baslik',
  '.ana-ust-baslik',
  '.ana-rakamlar li',
  '.yardim-tamirci-kart',
  '.etki-kpi-kart',
].join(',')

const EGIL = ['.ana-kategori', '.ana-ozellik', '.ana-yol', '.ana-adim', '.yardim-tamirci-kart', '.etki-kpi-kart', '.ana-ikili .card'].join(',')
const MIKNATIS = ['.btn-lg', '.ana-cagri-btn', '.topbar-cta'].join(',')
const EGIM_DERECE = 6
const MIKNATIS_GUCU = 0.14

const hareketAzalt = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const fareVar = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches
const kaydirmaZamaniDestekli = () => typeof CSS !== 'undefined' && CSS.supports('animation-timeline: view()')

/** Ekranın altındaki öğeleri gizler; görünür olunca sırayla belirtir. */
function belirmeKur(kok) {
  const goster = (gorunen) => {
    gorunen.forEach((el, i) => {
      gozcu.unobserve(el)
      el.style.transitionDelay = `${Math.min(i, 5) * 80}ms`
      el.classList.add('belirdi')
      // Bitince sınıflar kalkar; kartın kendi hover geçişleri geri gelir
      setTimeout(() => {
        el.classList.remove('belir-bekle', 'belirdi')
        el.style.transitionDelay = ''
      }, 900 + Math.min(i, 5) * 80)
    })
  }
  const gozcu = new IntersectionObserver(
    (girdiler) => goster(girdiler.filter((g) => g.isIntersecting).map((g) => g.target)),
    { rootMargin: '0px 0px -8% 0px' },
  )
  // Hızlı kaydırmada (ya da bölüm bağlantısıyla atlayınca) üstte kalan öğeler de açılsın
  let kaydirmaBekleyen = 0
  const atlananlar = () => {
    kaydirmaBekleyen = 0
    goster([...kok.querySelectorAll('.belir-bekle:not(.belirdi)')].filter((el) => el.getBoundingClientRect().bottom < 0))
  }
  const kaydirildi = () => {
    if (!kaydirmaBekleyen) kaydirmaBekleyen = requestAnimationFrame(atlananlar)
  }
  window.addEventListener('scroll', kaydirildi, { passive: true })
  const gorunDestekli = kaydirmaZamaniDestekli()
  const tara = () => {
    kok.querySelectorAll(BELIR).forEach((el) => {
      if (el.dataset.belirmeBakildi) return
      el.dataset.belirmeBakildi = '1'
      if (gorunDestekli && el.closest('.gorun')) return // CSS zaten kaydırmayla gösteriyor
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return // zaten ekranda
      el.classList.add('belir-bekle')
      gozcu.observe(el)
    })
  }
  tara()
  // Teşhis sonucu gibi sonradan gelen içerik için
  let bekleyen = 0
  const degisim = new MutationObserver(() => {
    cancelAnimationFrame(bekleyen)
    bekleyen = requestAnimationFrame(tara)
  })
  degisim.observe(kok, { childList: true, subtree: true })
  return () => {
    gozcu.disconnect()
    degisim.disconnect()
    window.removeEventListener('scroll', kaydirildi)
    cancelAnimationFrame(kaydirmaBekleyen)
    cancelAnimationFrame(bekleyen)
    kok.querySelectorAll('.belir-bekle').forEach((el) => el.classList.remove('belir-bekle', 'belirdi'))
  }
}

/** Kart eğilme + ışık ve mıknatıs düğmeler (tek dinleyiciyle). */
function fareKur() {
  let egik = null
  let miknatis = null

  const birak = () => {
    if (egik) {
      egik.style.transform = ''
      egik.classList.remove('isik-acik')
      egik = null
    }
    if (miknatis) {
      miknatis.style.transform = ''
      miknatis = null
    }
  }

  const hareket = (e) => {
    const kart = e.target.closest?.(EGIL)
    if (kart !== egik) birak()
    if (kart) {
      egik = kart
      const r = kart.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width
      const y = (e.clientY - r.top) / r.height
      // Bazı kartlar üzerine gelince büyür (CSS'te --egil-buyut, örnek: kategori kutucukları)
      if (kart.dataset.buyut === undefined) {
        kart.dataset.buyut = parseFloat(getComputedStyle(kart).getPropertyValue('--egil-buyut')) || 1
      }
      kart.style.transform = `perspective(900px) rotateX(${(0.5 - y) * EGIM_DERECE}deg) rotateY(${(x - 0.5) * EGIM_DERECE}deg) translateY(-6px) scale(${kart.dataset.buyut})`
      kart.style.setProperty('--isik-x', `${e.clientX - r.left}px`)
      kart.style.setProperty('--isik-y', `${e.clientY - r.top}px`)
      // Işık ::after ile çizilir; kart ::after'ı başka iş için kullanıyorsa ışık eklenmez
      if (kart.dataset.isikUygun === undefined) {
        kart.dataset.isikUygun = getComputedStyle(kart, '::after').content === 'none' ? '1' : '0'
      }
      if (kart.dataset.isikUygun === '1') kart.classList.add('isik-acik')
    }
    const dugme = e.target.closest?.(MIKNATIS)
    if (dugme && dugme !== miknatis) {
      if (miknatis) miknatis.style.transform = ''
      miknatis = dugme
    }
    if (!dugme && miknatis) {
      miknatis.style.transform = ''
      miknatis = null
    }
    if (dugme && !dugme.disabled) {
      const r = dugme.getBoundingClientRect()
      const dx = (e.clientX - r.left - r.width / 2) * MIKNATIS_GUCU
      const dy = (e.clientY - r.top - r.height / 2) * MIKNATIS_GUCU
      dugme.style.transform = `translate(${dx}px, ${dy}px)`
    }
  }

  document.addEventListener('pointermove', hareket, { passive: true })
  document.addEventListener('pointerleave', birak)
  return () => {
    document.removeEventListener('pointermove', hareket)
    document.removeEventListener('pointerleave', birak)
    birak()
  }
}

/** Üst çubuk gölgesi ve kaydırma ilerleme çizgisi. */
function kaydirmaKur() {
  const kok = document.documentElement
  let bekleyen = 0
  const guncelle = () => {
    bekleyen = 0
    const yukseklik = kok.scrollHeight - window.innerHeight
    const oran = yukseklik > 0 ? Math.min(1, window.scrollY / yukseklik) : 0
    kok.style.setProperty('--kaydirma', oran.toFixed(4))
    document.querySelector('.topbar')?.classList.toggle('kaydirildi', window.scrollY > 40)
  }
  const dinle = () => {
    if (!bekleyen) bekleyen = requestAnimationFrame(guncelle)
  }
  guncelle()
  window.addEventListener('scroll', dinle, { passive: true })
  window.addEventListener('resize', dinle)
  return () => {
    window.removeEventListener('scroll', dinle)
    window.removeEventListener('resize', dinle)
    cancelAnimationFrame(bekleyen)
  }
}

export function useHareketler(pathname) {
  // Kaydırma çizgisi her zaman (hareket değil, bilgi)
  useEffect(() => kaydirmaKur(), [pathname])

  useEffect(() => {
    if (hareketAzalt() || !fareVar()) return undefined
    return fareKur()
  }, [])

  useEffect(() => {
    if (hareketAzalt() || typeof IntersectionObserver === 'undefined') return undefined
    const kok = document.querySelector('.sayfa-gecis')
    if (!kok) return undefined
    // Sayfa giriş animasyonu bitince kur (ilk ekrandaki öğeler zaten görünüyor)
    let temizle = () => {}
    const t = setTimeout(() => {
      temizle = belirmeKur(kok)
    }, 80)
    return () => {
      clearTimeout(t)
      temizle()
    }
  }, [pathname])
}
