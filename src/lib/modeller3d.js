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

function telefon(M, foto, bicim) {
  if (bicim === 'katlanir') return katlanirTelefon(M, foto)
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

/** Kapaklı / katlanır telefon: yarı açık durur, fotoğraf üst ekranda. */
function katlanirTelefon(M, foto) {
  const g = new THREE.Group()
  const alt = new THREE.Group()
  alt.add(parca(new RoundedBoxGeometry(0.8, 0.84, 0.08, 4, 0.1), M.koyu, 0, -0.42, 0))
  alt.add(parca(new THREE.PlaneGeometry(0.72, 0.76), M.cam, 0, -0.42, 0.041))
  alt.add(parca(new RoundedBoxGeometry(0.16, 0.02, 0.035, 2, 0.008), M.vurgu, 0, -0.845, 0))
  g.add(alt)
  const ust = new THREE.Group()
  ust.add(parca(new RoundedBoxGeometry(0.8, 0.84, 0.08, 4, 0.1), M.koyu, 0, 0.42, 0))
  const ekran = foto ? new THREE.MeshBasicMaterial({ map: fotoDokusu(foto, 0.72, 0.76) }) : M.cam
  ust.add(parca(new THREE.PlaneGeometry(0.72, 0.76), ekran, 0, 0.42, 0.041))
  for (const x of [-0.2, -0.05]) {
    const lens = parca(new THREE.CylinderGeometry(0.05, 0.05, 0.03, 24), M.cam, x, 0.66, -0.05)
    lens.rotation.x = Math.PI / 2
    ust.add(lens)
  }
  ust.rotation.x = -0.55 // menteşeden geriye açık
  g.add(ust)
  const mentese = parca(new THREE.CylinderGeometry(0.045, 0.045, 0.78, 20), M.metal)
  mentese.rotation.z = Math.PI / 2
  g.add(mentese)
  return g
}

function kulaklik(M, foto, bicim) {
  if (bicim === 'kulak-ustu') return kulakUstu(M)
  if (bicim === 'kablolu') return kabloluKulaklik(M)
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

/** Kafa bantlı, kulak üstü kulaklık. */
function kulakUstu(M) {
  const g = new THREE.Group()
  // Kafa bandı: üst yarım çember, içi yastıklı
  const bant = parca(new THREE.TorusGeometry(0.62, 0.05, 16, 64, Math.PI), M.koyu)
  bant.scale.set(1, 1.05, 1.4)
  g.add(bant)
  const yastik = parca(new THREE.TorusGeometry(0.575, 0.03, 12, 48, Math.PI * 0.6), M.lastik)
  yastik.rotation.z = Math.PI * 0.2
  g.add(yastik)
  for (const yon of [-1, 1]) {
    // Uzatma kızağı
    g.add(boru(new THREE.Vector3(yon * 0.62, 0.02, 0), new THREE.Vector3(yon * 0.64, -0.3, 0), 0.03, M.metal))
    const kap = new THREE.Group()
    const govde = parca(new THREE.CylinderGeometry(0.3, 0.27, 0.16, 40), M.koyu)
    govde.rotation.z = Math.PI / 2
    kap.add(govde)
    const dis = parca(new THREE.CircleGeometry(0.21, 40), M.ana, yon * 0.081, 0, 0)
    dis.rotation.y = (yon * Math.PI) / 2
    kap.add(dis)
    const logo = parca(new THREE.CircleGeometry(0.05, 24), M.vurgu, yon * 0.082, 0, 0)
    logo.rotation.y = (yon * Math.PI) / 2
    kap.add(logo)
    const minder = parca(new THREE.TorusGeometry(0.2, 0.075, 16, 40), M.lastik, -yon * 0.1, 0, 0)
    minder.rotation.y = Math.PI / 2
    kap.add(minder)
    kap.scale.set(1, 1.18, 1)
    kap.position.set(yon * 0.66, -0.52, 0)
    g.add(kap)
  }
  return g
}

/** Kablolu kulak içi kulaklık: iki tane, Y ayrımı ve jak fişi. */
function kabloluKulaklik(M) {
  const g = new THREE.Group()
  const v = (x, y, z = 0) => new THREE.Vector3(x, y, z)
  const ayrim = v(0, -0.12, 0.04)
  for (const yon of [-1, 1]) {
    const tane = new THREE.Group()
    tane.add(parca(new THREE.SphereGeometry(0.19, 32, 32), M.beyaz))
    tane.add(parca(new THREE.SphereGeometry(0.1, 24, 24), M.lastik, 0, 0.02, 0.13))
    tane.add(parca(new THREE.CapsuleGeometry(0.06, 0.16, 8, 16), M.beyaz, 0, -0.22, -0.02))
    tane.position.set(yon * 0.3, 0.5, 0)
    tane.rotation.z = yon * 0.3
    g.add(tane)
    const kol = new THREE.CatmullRomCurve3([v(yon * 0.36, 0.22), v(yon * 0.26, 0.04, 0.08), v(yon * 0.07, -0.06, 0.06), ayrim])
    g.add(new THREE.Mesh(new THREE.TubeGeometry(kol, 60, 0.03, 10, false), M.beyaz))
  }
  g.add(parca(new RoundedBoxGeometry(0.1, 0.16, 0.1, 2, 0.03), M.ana, ayrim.x, ayrim.y - 0.04, ayrim.z))
  const ana = new THREE.CatmullRomCurve3([ayrim, v(0.14, -0.35, 0.08), v(-0.08, -0.52, -0.04), v(0, -0.66, 0)])
  g.add(new THREE.Mesh(new THREE.TubeGeometry(ana, 80, 0.032, 10, false), M.beyaz))
  g.add(boru(v(0, -0.66), v(0, -0.86), 0.06, M.beyaz))
  g.add(boru(v(0, -0.86), v(0, -1.06), 0.028, M.metal))
  for (const y of [-0.93, -0.99]) {
    const halka = parca(new THREE.TorusGeometry(0.029, 0.006, 6, 16), M.koyu, 0, y, 0)
    halka.rotation.x = Math.PI / 2
    g.add(halka)
  }
  return g
}

/** Kablo ucunun metal kısmı: biçime göre USB-C (oval), Lightning (ince yassı), Micro-USB (yamuk). */
function kabloUcu(M, bicim) {
  if (bicim === 'lightning') return parca(new RoundedBoxGeometry(0.075, 0.15, 0.022, 2, 0.01), M.metal, 0, 0.365, 0)
  if (bicim === 'micro-usb') {
    const uc = parca(new THREE.CylinderGeometry(0.06, 0.045, 0.1, 4), M.metal, 0, 0.34, 0)
    uc.rotation.y = Math.PI / 4
    uc.scale.set(1, 1, 0.35)
    return uc
  }
  return parca(new RoundedBoxGeometry(0.11, 0.13, 0.045, 2, 0.022), M.metal, 0, 0.35, 0)
}

function sarjKablosu(M, foto, bicim) {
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
    // Bir uç USB-A (bilgisayar/adaptör tarafı), diğeri biçime göre
    fis.add(t === 0 ? parca(new RoundedBoxGeometry(0.15, 0.14, 0.06, 2, 0.006), M.metal, 0, 0.36, 0) : kabloUcu(M, bicim))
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

function bisiklet(M, foto, bicim) {
  const dag = bicim === 'dag'
  const g = new THREE.Group()
  const v = (x, y, z = 0) => new THREE.Vector3(x, y, z)
  const arka = v(-0.78, 0)
  const on = v(0.78, 0)
  for (const merkez of [arka, on]) {
    const teker = parca(new THREE.TorusGeometry(0.5, dag ? 0.075 : 0.04, 12, 64), M.lastik, merkez.x, merkez.y)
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
  // Dağ bisikletinde düz ve geniş gidon, amortisörlü çatal
  const gidonYari = dag ? 0.38 : 0.28
  g.add(boru(v(0.44, 0.74, -gidonYari), v(0.44, 0.74, gidonYari), 0.025, M.koyu))
  if (dag) {
    for (const z of [-0.06, 0.06]) g.add(boru(v(0.53, 0.4, z), v(0.63, 0.2, z), 0.045, M.vurgu))
    for (const z of [-0.38, 0.38]) g.add(boru(v(0.44, 0.74, z), v(0.44, 0.74, z * 1.25), 0.035, M.lastik))
  }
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

/** Kategoriye ve biçime uygun 3D modeli kurar. Bilinmeyen kategori için "diger", bilinmeyen biçim için kategorinin ilk modeli kullanılır. */
export function modelKur(kategori, foto, bicim) {
  const ciz = CIZIMLER[kategori] ?? diger
  return ciz(malzemeler(), foto, bicim)
}
