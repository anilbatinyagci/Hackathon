// Teşhis ekranındaki 3D modeller (Yiğit).
// Her kategori için uygulamanın içinde çizilen, internetten bir şey indirmeyen basit ama şık bir model.
// Renkler styles.css değişkenlerinden okunur.
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

function renk(degisken, yedek) {
  const deger = getComputedStyle(document.documentElement).getPropertyValue(degisken).trim()
  return new THREE.Color(deger || yedek)
}

function malzemeler() {
  return {
    ana: new THREE.MeshStandardMaterial({ color: renk('--c-primary', '#0b7a55'), roughness: 0.35, metalness: 0.15 }),
    vurgu: new THREE.MeshStandardMaterial({ color: renk('--c-accent', '#f2a516'), roughness: 0.4, metalness: 0.1 }),
    koyu: new THREE.MeshStandardMaterial({ color: renk('--c-ink', '#0e2a20'), roughness: 0.3, metalness: 0.4 }),
    beyaz: new THREE.MeshStandardMaterial({ color: renk('--c-surface', '#ffffff'), roughness: 0.25, metalness: 0.05 }),
    metal: new THREE.MeshStandardMaterial({ color: 0xc9ccd1, roughness: 0.2, metalness: 1 }),
    lastik: new THREE.MeshStandardMaterial({ color: 0x1b1d1f, roughness: 0.85, metalness: 0 }),
    cam: new THREE.MeshStandardMaterial({ color: 0x0a0c10, roughness: 0.05, metalness: 0.6 }),
  }
}

const parca = (geometri, malzeme, x = 0, y = 0, z = 0) => {
  const m = new THREE.Mesh(geometri, malzeme)
  m.position.set(x, y, z)
  return m
}

/** a ile b noktası arasına r kalınlığında boru koyar. */
function boru(a, b, r, malzeme) {
  const fark = new THREE.Vector3().subVectors(b, a)
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, fark.length(), 16), malzeme)
  m.position.copy(a).addScaledVector(fark, 0.5)
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), fark.normalize())
  return m
}

/** Fotoğrafı, düzlemi kaplayacak şekilde (object-fit: cover) doku olarak hazırlar. */
function fotoDokusu(url, genislik, yukseklik) {
  const doku = new THREE.TextureLoader().load(url, (d) => {
    const resim = d.image.width / d.image.height
    const yuzey = genislik / yukseklik
    if (resim > yuzey) {
      d.repeat.set(yuzey / resim, 1)
      d.offset.set((1 - d.repeat.x) / 2, 0)
    } else {
      d.repeat.set(1, resim / yuzey)
      d.offset.set(0, (1 - d.repeat.y) / 2)
    }
    d.needsUpdate = true
  })
  doku.colorSpace = THREE.SRGBColorSpace
  return doku
}

function telefon(M, foto) {
  const g = new THREE.Group()
  g.add(parca(new RoundedBoxGeometry(0.8, 1.64, 0.09, 4, 0.11), M.koyu))
  const ekranMalzeme = foto
    ? new THREE.MeshBasicMaterial({ map: fotoDokusu(foto, 0.72, 1.54) })
    : M.cam
  g.add(parca(new THREE.PlaneGeometry(0.72, 1.54), ekranMalzeme, 0, 0, 0.0465))
  // Arka kamera modülü
  g.add(parca(new RoundedBoxGeometry(0.32, 0.32, 0.04, 3, 0.06), M.koyu, -0.18, 0.56, -0.06))
  for (const [x, y] of [[-0.25, 0.63], [-0.11, 0.63], [-0.25, 0.49]]) {
    const lens = parca(new THREE.CylinderGeometry(0.052, 0.052, 0.03, 24), M.cam, x, y, -0.085)
    lens.rotation.x = Math.PI / 2
    g.add(lens)
    const halka = parca(new THREE.TorusGeometry(0.055, 0.008, 8, 24), M.metal, x, y, -0.1)
    g.add(halka)
  }
  // Yan tuşlar ve şarj girişi
  g.add(parca(new RoundedBoxGeometry(0.02, 0.2, 0.03, 2, 0.01), M.metal, 0.405, 0.35, 0))
  g.add(parca(new RoundedBoxGeometry(0.02, 0.12, 0.03, 2, 0.01), M.metal, -0.405, 0.4, 0))
  g.add(parca(new RoundedBoxGeometry(0.16, 0.02, 0.035, 2, 0.008), M.vurgu, 0, -0.825, 0))
  return g
}

function kulaklik(M) {
  const g = new THREE.Group()
  const kutu = parca(new RoundedBoxGeometry(0.9, 0.7, 0.42, 5, 0.2), M.beyaz, 0, -0.25, 0)
  g.add(kutu)
  g.add(parca(new THREE.BoxGeometry(0.86, 0.012, 0.425), M.koyu, 0, -0.05, 0)) // kapak çizgisi
  g.add(parca(new THREE.SphereGeometry(0.025, 16, 16), M.ana, 0, -0.2, 0.21)) // ışık
  for (const yon of [-1, 1]) {
    const tane = new THREE.Group()
    tane.add(parca(new THREE.SphereGeometry(0.17, 32, 32), M.beyaz))
    tane.add(parca(new THREE.SphereGeometry(0.09, 24, 24), M.koyu, 0, 0, 0.12)) // ızgara
    tane.add(parca(new THREE.CapsuleGeometry(0.05, 0.36, 8, 16), M.beyaz, 0, -0.3, -0.02))
    tane.position.set(yon * 0.28, 0.45, 0)
    tane.rotation.z = yon * 0.35
    g.add(tane)
  }
  return g
}

function sarjKablosu(M) {
  const g = new THREE.Group()
  const egri = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.7, -0.55, 0),
    new THREE.Vector3(-0.45, -0.05, 0.18),
    new THREE.Vector3(-0.05, 0.3, -0.12),
    new THREE.Vector3(0.3, 0.08, 0.2),
    new THREE.Vector3(0.12, -0.3, 0),
    new THREE.Vector3(0.48, -0.4, -0.16),
    new THREE.Vector3(0.7, 0.12, 0),
  ])
  g.add(new THREE.Mesh(new THREE.TubeGeometry(egri, 200, 0.06, 16, false), M.beyaz))
  g.add(parca(new THREE.TorusGeometry(0.07, 0.03, 10, 24), M.ana, egri.getPointAt(0.5).x, egri.getPointAt(0.5).y, egri.getPointAt(0.5).z)) // kablo bağı
  for (const t of [0, 1]) {
    const nokta = egri.getPointAt(t)
    const yon = egri.getTangentAt(t).multiplyScalar(t === 0 ? -1 : 1)
    const fis = new THREE.Group()
    fis.add(parca(new RoundedBoxGeometry(0.16, 0.32, 0.1, 3, 0.04), M.beyaz, 0, 0.14, 0))
    fis.add(parca(new RoundedBoxGeometry(0.11, 0.13, 0.045, 2, 0.018), M.metal, 0, 0.35, 0))
    fis.position.copy(nokta)
    fis.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), yon.normalize())
    g.add(fis)
  }
  return g
}

function sarjAdaptoru(M) {
  const g = new THREE.Group()
  g.add(parca(new RoundedBoxGeometry(0.75, 0.75, 0.62, 5, 0.12), M.beyaz))
  g.add(parca(new RoundedBoxGeometry(0.2, 0.08, 0.02, 2, 0.03), M.koyu, 0, 0, 0.312)) // USB-C girişi
  g.add(parca(new THREE.CircleGeometry(0.035, 20), M.ana, 0, -0.22, 0.311))
  for (const x of [-0.13, 0.13]) {
    const uc = parca(new THREE.CylinderGeometry(0.04, 0.04, 0.34, 16), M.metal, x, 0, -0.47)
    uc.rotation.x = Math.PI / 2
    g.add(uc)
  }
  return g
}

function bisiklet(M) {
  const g = new THREE.Group()
  const v = (x, y, z = 0) => new THREE.Vector3(x, y, z)
  const arka = v(-0.78, 0)
  const on = v(0.78, 0)
  for (const merkez of [arka, on]) {
    const teker = parca(new THREE.TorusGeometry(0.5, 0.04, 12, 64), M.lastik, merkez.x, merkez.y)
    g.add(teker)
    g.add(parca(new THREE.TorusGeometry(0.45, 0.012, 8, 48), M.metal, merkez.x, merkez.y))
    const noktalar = []
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2
      noktalar.push(merkez.x, merkez.y, 0, merkez.x + Math.cos(a) * 0.45, merkez.y + Math.sin(a) * 0.45, 0)
    }
    const telGeo = new THREE.BufferGeometry()
    telGeo.setAttribute('position', new THREE.Float32BufferAttribute(noktalar, 3))
    g.add(new THREE.LineSegments(telGeo, new THREE.LineBasicMaterial({ color: 0xb9bdc3 })))
    const gobek = parca(new THREE.CylinderGeometry(0.05, 0.05, 0.14, 16), M.metal, merkez.x, merkez.y)
    gobek.rotation.x = Math.PI / 2
    g.add(gobek)
  }
  const pedal = v(-0.1, -0.05)
  const sele = v(-0.28, 0.58)
  const gidonUst = v(0.48, 0.58)
  const gidonAlt = v(0.53, 0.4)
  for (const [a, b] of [[arka, pedal], [arka, sele], [pedal, sele], [sele, gidonUst], [pedal, gidonAlt], [gidonUst, gidonAlt], [gidonAlt, on]]) {
    g.add(boru(a, b, 0.035, M.ana))
  }
  g.add(boru(gidonUst, v(0.44, 0.74), 0.025, M.koyu))
  g.add(boru(v(0.44, 0.74, -0.28), v(0.44, 0.74, 0.28), 0.025, M.koyu))
  g.add(parca(new RoundedBoxGeometry(0.3, 0.07, 0.14, 3, 0.03), M.koyu, -0.31, 0.66, 0))
  g.add(boru(sele, v(-0.3, 0.64), 0.022, M.metal))
  const disli = parca(new THREE.CylinderGeometry(0.12, 0.12, 0.03, 24), M.vurgu, pedal.x, pedal.y, 0.06)
  disli.rotation.x = Math.PI / 2
  g.add(disli)
  return g
}

function scooter(M) {
  const g = new THREE.Group()
  g.add(parca(new RoundedBoxGeometry(1.15, 0.07, 0.26, 3, 0.03), M.koyu, 0, 0, 0))
  g.add(parca(new THREE.BoxGeometry(0.8, 0.008, 0.2), M.lastik, -0.05, 0.039, 0)) // basma yüzeyi
  for (const x of [-0.6, 0.66]) {
    const teker = parca(new THREE.CylinderGeometry(0.15, 0.15, 0.08, 32), M.lastik, x, -0.06, 0)
    teker.rotation.x = Math.PI / 2
    g.add(teker)
    const jant = parca(new THREE.CylinderGeometry(0.08, 0.08, 0.09, 24), M.ana, x, -0.06, 0)
    jant.rotation.x = Math.PI / 2
    g.add(jant)
  }
  g.add(boru(new THREE.Vector3(0.62, -0.02, 0), new THREE.Vector3(0.5, 1.15, 0), 0.035, M.ana))
  g.add(boru(new THREE.Vector3(0.5, 1.15, -0.3), new THREE.Vector3(0.5, 1.15, 0.3), 0.03, M.koyu))
  for (const z of [-0.3, 0.3]) g.add(boru(new THREE.Vector3(0.5, 1.15, z), new THREE.Vector3(0.5, 1.15, z * 1.3), 0.04, M.lastik))
  g.add(parca(new RoundedBoxGeometry(0.12, 0.07, 0.1, 2, 0.02), M.vurgu, 0.5, 1.08, 0)) // ekran
  g.add(parca(new THREE.SphereGeometry(0.04, 16, 16), M.vurgu, 0.58, 0.55, 0)) // far
  return g
}

function diger(M, foto) {
  const g = new THREE.Group()
  if (foto) {
    g.add(parca(new RoundedBoxGeometry(1.15, 1.15, 0.1, 4, 0.08), M.beyaz))
    g.add(parca(new THREE.PlaneGeometry(1.03, 1.03), new THREE.MeshBasicMaterial({ map: fotoDokusu(foto, 1, 1) }), 0, 0, 0.051))
    g.add(parca(new RoundedBoxGeometry(1.15, 1.15, 0.02, 4, 0.01), M.ana, 0, 0, -0.06))
    return g
  }
  // Fotoğraf yoksa: Onar'ın simgesi olan somun
  const somun = parca(new THREE.CylinderGeometry(0.6, 0.6, 0.32, 6), M.vurgu)
  somun.rotation.x = Math.PI / 2
  g.add(somun)
  g.add(parca(new THREE.TorusGeometry(0.26, 0.06, 16, 48), M.koyu, 0, 0, 0.17))
  return g
}

const CIZIMLER = {
  telefon,
  kulaklik,
  'sarj-kablosu': sarjKablosu,
  'sarj-adaptoru': sarjAdaptoru,
  bisiklet,
  scooter,
  diger,
}

/** Kategoriye uygun 3D modeli kurar. Bilinmeyen kategori için "diger" kullanılır. */
export function modelKur(kategori, foto) {
  const ciz = CIZIMLER[kategori] ?? diger
  return ciz(malzemeler(), foto)
}
