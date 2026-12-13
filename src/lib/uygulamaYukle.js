// Onar'ı telefona / bilgisayara uygulama olarak yükleme.
// Tarayıcının yükleme olayı sayfa açılır açılmaz gelebildiği için dinleyici
// bu dosya içe aktarıldığı anda (React'tan önce) kurulur.
import { useEffect, useState } from 'react'

let bekleyenIstem = null
const dinleyiciler = new Set()
const bildir = () => dinleyiciler.forEach((f) => f())

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (olay) => {
    olay.preventDefault()
    bekleyenIstem = olay
    bildir()
  })
  window.addEventListener('appinstalled', () => {
    bekleyenIstem = null
    try { localStorage.setItem('onar.yuklendi', '1') } catch { /* gizli sekme */ }
    bildir()
  })
}

export function servisCalisaniKaydet() {
  if (!('serviceWorker' in navigator) || !import.meta.env.PROD) return
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {})
  })
}

const uygulamaIcindeMi = () =>
  matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true

export function platformBul() {
  const ua = navigator.userAgent
  const ios = /iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1)
  if (ios) return 'ios'
  if (/android/i.test(ua)) return 'android'
  return 'masaustu'
}

export function useUygulamaYukle() {
  const [, yenile] = useState(0)
  useEffect(() => {
    const f = () => yenile((n) => n + 1)
    dinleyiciler.add(f)
    return () => dinleyiciler.delete(f)
  }, [])

  let yuklendi = false
  try { yuklendi = localStorage.getItem('onar.yuklendi') === '1' } catch { /* gizli sekme */ }

  return {
    // Uygulamanın içinden açıldıysa ya da az önce yüklendiyse düğme gizlenir
    gorunur: !uygulamaIcindeMi() && !(yuklendi && !bekleyenIstem),
    dogrudanYuklenebilir: Boolean(bekleyenIstem),
    async yukle() {
      if (!bekleyenIstem) return false
      const istem = bekleyenIstem
      bekleyenIstem = null
      await istem.prompt()
      const { outcome } = await istem.userChoice
      bildir()
      return outcome === 'accepted'
    },
  }
}
