// Ana sayfadaki "içine bakalım" sahnesi: eşyalar sırayla parçalarına ayrılır ve yeniden birleşir.
// - three.js büyük olduğu için ParcaAnimasyonu.jsx bu dosyayı sadece bölüm ekrana yaklaşınca yükler.
// - Ekranda değilken ya da sekme arkadayken çizmez.
// - Hareket azaltma tercihinde parçalanma ve dönme olmaz; eşya birleşik durur ve yavaşça değişir.
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { modelKur } from '../lib/modeller3d.js'

const BAKIS = new THREE.Vector3(0.35, 0.4, 1).normalize()

// Süreler (saniye): birleşik bekle → ayrıl → ayrık bekle → birleş → birleşik bekle → sonraki eşya
const BEKLE = 1.8
const AYRIL = 1.4
const AYRIK = 1.6
const BIRLES = 1.4
const SON = 1.2
const TUR = BEKLE + AYRIL + AYRIK + BIRLES + SON
const GECIS = 0.35 // eşya değişirken küçülüp büyüme

const yumusak = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)

function ayrilmaOrani(t) {
  if (t < BEKLE) return 0
  if (t < BEKLE + AYRIL) return yumusak((t - BEKLE) / AYRIL)
  if (t < BEKLE + AYRIL + AYRIK) return 1
  if (t < BEKLE + AYRIL + AYRIK + BIRLES) return 1 - yumusak((t - BEKLE - AYRIL - AYRIK) / BIRLES)
  return 0
}

/** Modeli ortalar ve her parçanın nereye uçacağını hesaplar. */
function hazirla(kategori, bicim) {
  const model = modelKur(kategori, null, bicim)
  const kutu = new THREE.Box3().setFromObject(model)
  const merkez = kutu.getCenter(new THREE.Vector3())
  model.position.sub(merkez)
  const yaricap = kutu.getBoundingSphere(new THREE.Sphere()).radius

  const parcalar = model.children.map((p, i) => {
    const pk = new THREE.Box3().setFromObject(p)
    const yon = pk.isEmpty() ? new THREE.Vector3() : pk.getCenter(new THREE.Vector3()).sub(merkez)
    // Merkezdeki parça (gövde) yerinde kalır; diğerleri merkezden dışarı, biraz da öne açılır
    const uzaklik = yon.length()
    if (uzaklik < yaricap * 0.08) yon.set(0, 0, 0)
    else yon.normalize().multiplyScalar(yaricap * (0.2 + 0.2 * Math.min(1, uzaklik / yaricap))).add(new THREE.Vector3(0, 0, yaricap * 0.1))
    return {
      nesne: p,
      bas: p.position.clone(),
      donusBas: p.rotation.clone(),
      kayma: yon,
      sapma: ((i % 5) - 2) * 0.06,
    }
  })
  return { model, parcalar, yaricap }
}

export default function ParcaSahnesi({ esyalar, onDegis }) {
  const kap = useRef(null)
  const degisRef = useRef(onDegis)
  degisRef.current = onDegis

  useEffect(() => {
    const el = kap.current
    if (!el) return
    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    } catch {
      return
    }
    const hareketAzalt = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    el.appendChild(renderer.domElement)

    const sahne = new THREE.Scene()
    const pmrem = new THREE.PMREMGenerator(renderer)
    const ortam = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    sahne.environment = ortam
    const isik = new THREE.DirectionalLight(0xffffff, 1.3)
    isik.position.set(2, 3, 2)
    // Arkadan gelen ışık: koyu temada koyu parçaların kenarları seçilsin
    const arka = new THREE.DirectionalLight(0xffffff, 1.6)
    arka.position.set(-2, 1.5, -2.5)
    sahne.add(isik, arka, new THREE.HemisphereLight(0xffffff, 0x445544, 0.8))

    const kamera = new THREE.PerspectiveCamera(32, 1, 0.01, 100)
    const donen = new THREE.Group()
    donen.rotation.y = -0.55
    sahne.add(donen)

    let sira = 0
    let aktif = null
    const temizle = (n) =>
      n.traverse((x) => {
        x.geometry?.dispose()
        const liste = Array.isArray(x.material) ? x.material : x.material ? [x.material] : []
        liste.forEach((m) => m.dispose())
      })

    const yukle = (i) => {
      if (aktif) {
        donen.remove(aktif.model)
        temizle(aktif.model)
      }
      const { kategori, bicim } = esyalar[i]
      aktif = hazirla(kategori, bicim)
      donen.add(aktif.model)
      // Ayrık hali de kadraja sığsın
      const uzaklik = (aktif.yaricap * 1.3) / Math.sin(THREE.MathUtils.degToRad(16))
      kamera.position.copy(BAKIS).multiplyScalar(uzaklik)
      kamera.lookAt(0, 0, 0)
      degisRef.current?.(i)
    }
    yukle(0)

    const boyutla = () => {
      const { width, height } = el.getBoundingClientRect()
      if (!width || !height) return
      renderer.setSize(width, height, false)
      kamera.aspect = width / height
      kamera.updateProjectionMatrix()
    }
    boyutla()
    const gozlemci = new ResizeObserver(boyutla)
    gozlemci.observe(el)

    let gorunur = true
    const gorunurluk = new IntersectionObserver(([g]) => { gorunur = g.isIntersecting })
    gorunurluk.observe(el)

    const saat = new THREE.Clock()
    let zaman = 0
    let kare
    const ciz = () => {
      kare = requestAnimationFrame(ciz)
      const dt = Math.min(saat.getDelta(), 0.05)
      if (!gorunur || document.hidden) return
      zaman += dt
      const sure = hareketAzalt ? 6 : TUR
      if (zaman >= sure) {
        zaman = 0
        sira = (sira + 1) % esyalar.length
        yukle(sira)
      }
      if (!hareketAzalt) {
        const oran = ayrilmaOrani(zaman)
        for (const p of aktif.parcalar) {
          p.nesne.position.copy(p.bas).addScaledVector(p.kayma, oran)
          p.nesne.rotation.set(p.donusBas.x + p.sapma * oran, p.donusBas.y + p.sapma * oran, p.donusBas.z)
        }
        donen.rotation.y += dt * 0.25
        // Eşya değişirken yumuşak geçiş
        const giris = Math.min(1, zaman / GECIS)
        const cikis = Math.min(1, (sure - zaman) / GECIS)
        donen.scale.setScalar(yumusak(Math.min(giris, cikis)) * 0.15 + 0.85)
        aktif.model.visible = Math.min(giris, cikis) > 0.02
      }
      renderer.render(sahne, kamera)
    }
    ciz()

    return () => {
      cancelAnimationFrame(kare)
      gozlemci.disconnect()
      gorunurluk.disconnect()
      if (aktif) temizle(aktif.model)
      ortam.dispose()
      pmrem.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [esyalar])

  return <div ref={kap} className="parca-sahne" />
}
