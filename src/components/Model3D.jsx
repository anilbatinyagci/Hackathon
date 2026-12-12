// Teşhis edilen eşyanın döndürülebilir 3D modeli (Yiğit).
// - Sürükleyerek döndürülür, tekerlek ya da iki parmakla yakınlaştırılır.
// - Kullanıcı dokunmayınca model normal boyutuna döner ve saat yönünün tersine yavaşça döner.
// three.js büyük bir kütüphane: Urun3D.jsx bu dosyayı sadece gerektiğinde yükler.
import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { modelKur } from '../lib/modeller3d.js'

const BOSTA_BEKLEME = 2500 // ms: son dokunuştan sonra kendi kendine dönmeye başlama süresi
const DONUS_HIZI = 0.45 // radyan/saniye (yukarıdan bakınca saat yönünün tersi)
const BAKIS = new THREE.Vector3(0.35, 0.45, 1).normalize() // varsayılan kamera yönü (hafif üstten)

/** Yere düşen yumuşak gölge dokusu */
function golgeDokusu() {
  const tuval = document.createElement('canvas')
  tuval.width = tuval.height = 128
  const c = tuval.getContext('2d')
  const g = c.createRadialGradient(64, 64, 0, 64, 64, 64)
  g.addColorStop(0, 'rgba(0,0,0,0.2)')
  g.addColorStop(1, 'rgba(0,0,0,0)')
  c.fillStyle = g
  c.fillRect(0, 0, 128, 128)
  return new THREE.CanvasTexture(tuval)
}

export default function Model3D({ kategori, bicim, marka, model: urunModeli }) {
  const kap = useRef(null)
  const [destekYok, setDestekYok] = useState(false)

  useEffect(() => {
    const el = kap.current
    if (!el) return

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    } catch {
      setDestekYok(true)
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
    const isik = new THREE.DirectionalLight(0xffffff, 1.4)
    isik.position.set(2, 3, 2)
    sahne.add(isik, new THREE.HemisphereLight(0xffffff, 0x445544, 0.6))

    // Model: ortala ve boyutuna göre kamera uzaklığını ayarla
    const model = modelKur(kategori, { marka, model: urunModeli }, bicim)
    const kutu = new THREE.Box3().setFromObject(model)
    const merkez = kutu.getCenter(new THREE.Vector3())
    model.position.sub(merkez)
    const donen = new THREE.Group()
    donen.add(model)
    donen.rotation.y = -0.5
    sahne.add(donen)

    const yaricap = kutu.getBoundingSphere(new THREE.Sphere()).radius
    const golge = new THREE.Mesh(
      new THREE.PlaneGeometry(yaricap * 1.7, yaricap * 1.7),
      new THREE.MeshBasicMaterial({ map: golgeDokusu(), transparent: true, depthWrite: false }),
    )
    golge.rotation.x = -Math.PI / 2
    golge.position.y = kutu.min.y - merkez.y - 0.04
    sahne.add(golge)

    const kamera = new THREE.PerspectiveCamera(35, 1, 0.01, 100)
    const uzaklik = yaricap / Math.sin(THREE.MathUtils.degToRad(35 / 2)) * 1.3
    const varsayilan = BAKIS.clone().multiplyScalar(uzaklik)
    kamera.position.copy(varsayilan)

    const kontrol = new OrbitControls(kamera, renderer.domElement)
    kontrol.enableDamping = true
    kontrol.enablePan = false
    kontrol.minDistance = uzaklik * 0.45
    kontrol.maxDistance = uzaklik * 1.8
    kontrol.rotateSpeed = 0.8

    let surukleniyor = false
    let sonDokunus = -Infinity
    kontrol.addEventListener('start', () => { surukleniyor = true })
    kontrol.addEventListener('end', () => { surukleniyor = false; sonDokunus = performance.now() })
    // Tekerlekle yakınlaştırma "start" olayı üretmez; onu da dokunuş say
    const tekerlek = () => { sonDokunus = performance.now() }
    renderer.domElement.addEventListener('wheel', tekerlek, { passive: true })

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

    // Ekranda görünmüyorsa çizme (pil ve işlemci dostu)
    let gorunur = true
    const gorunurluk = new IntersectionObserver(([g]) => { gorunur = g.isIntersecting })
    gorunurluk.observe(el)

    const saat = new THREE.Clock()
    let kare
    const ciz = () => {
      kare = requestAnimationFrame(ciz)
      const dt = Math.min(saat.getDelta(), 0.05)
      if (!gorunur || document.hidden) return
      const bosta = !surukleniyor && performance.now() - sonDokunus > BOSTA_BEKLEME
      if (bosta) {
        // Normal boyutuna ve bakış açısına yumuşakça dön, sonra kendi kendine dön
        kamera.position.lerp(varsayilan, 1 - Math.pow(0.04, dt))
        if (!hareketAzalt) donen.rotation.y += DONUS_HIZI * dt
      }
      kontrol.update()
      renderer.render(sahne, kamera)
    }
    ciz()

    return () => {
      cancelAnimationFrame(kare)
      gozlemci.disconnect()
      gorunurluk.disconnect()
      renderer.domElement.removeEventListener('wheel', tekerlek)
      kontrol.dispose()
      sahne.traverse((n) => {
        n.geometry?.dispose()
        const liste = Array.isArray(n.material) ? n.material : n.material ? [n.material] : []
        liste.forEach((m) => { m.map?.dispose(); m.dispose() })
      })
      ortam.dispose()
      pmrem.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [kategori, bicim, marka, urunModeli])

  if (destekYok) {
    return <p className="urun-3d-yok">Bu cihaz 3D görünümü desteklemiyor.</p>
  }
  return <div ref={kap} className="urun-3d-sahne" />
}
