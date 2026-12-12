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
    // Ev eşyaları: temadan bağımsız gerçek renkler (buzdolabı beyaz, dolap ahşap görünsün)
    govde: new THREE.MeshStandardMaterial({ color: 0xeef1ef, roughness: 0.35, metalness: 0.05 }),
    ahsap: new THREE.MeshStandardMaterial({ color: 0xb3845a, roughness: 0.7, metalness: 0 }),
    ahsapAcik: new THREE.MeshStandardMaterial({ color: 0xc99a6c, roughness: 0.65, metalness: 0 }),
    seffaf: new THREE.MeshStandardMaterial({ color: 0xfff6d8, roughness: 0.1, metalness: 0, transparent: true, opacity: 0.55, emissive: 0xffd36a, emissiveIntensity: 0.25 }),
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

/** Arka kamera merceği: cam ve metal halka */
function mercek(g, M, x, y, r = 0.052, z = -0.085) {
  g.add(yatay(parca(new THREE.CylinderGeometry(r, r, 0.03, 24), M.cam, x, y, z)))
  g.add(parca(new THREE.TorusGeometry(r + 0.003, 0.008, 8, 24), M.metal, x, y, z - 0.015))
}

const markaAnahtari3d = (marka) => {
  const m = (marka ?? '').toLocaleLowerCase('tr-TR')
  if (/apple|iphone/.test(m)) return 'apple'
  if (/samsung|galaxy/.test(m)) return 'samsung'
  return 'diger'
}

/**
 * Akıllı telefon. Ekran koyu camdır (fotoğraf yapıştırılmaz: fotoğraf telefonun arkası da olabilir).
 * Arka kamera düzeni markaya göre değişir; logo çizilmez.
 */
function telefon(M, urun, bicim) {
  if (bicim === 'katlanir') return katlanirTelefon(M)
  const g = new THREE.Group()
  const marka = markaAnahtari3d(urun?.marka)
  g.add(parca(new RoundedBoxGeometry(0.8, 1.64, 0.09, 4, 0.11), M.koyu))
  g.add(parca(new THREE.PlaneGeometry(0.72, 1.54), M.cam, 0, 0, 0.0465))
  const siyah = new THREE.MeshBasicMaterial({ color: 0x000000 })
  if (marka === 'apple') {
    g.add(parca(new RoundedBoxGeometry(0.2, 0.055, 0.004, 2, 0.027), siyah, 0, 0.69, 0.048)) // ön kamera adası
    g.add(parca(new RoundedBoxGeometry(0.36, 0.36, 0.04, 3, 0.08), M.koyu, 0.17, 0.55, -0.06))
    const pro = /pro/i.test(urun?.model ?? '')
    const lensler = pro ? [[0.26, 0.64], [0.26, 0.46], [0.1, 0.55]] : [[0.25, 0.63], [0.11, 0.48]]
    for (const [x, y] of lensler) mercek(g, M, x, y, 0.058)
    g.add(parca(new THREE.SphereGeometry(0.022, 12, 12), M.govde, 0.1, pro ? 0.66 : 0.63, -0.082)) // flaş
  } else if (marka === 'samsung') {
    g.add(yatay(parca(new THREE.CylinderGeometry(0.018, 0.018, 0.004, 16), siyah, 0, 0.71, 0.048))) // ön kamera deliği
    for (const y of [0.64, 0.5, 0.36]) mercek(g, M, 0.26, y, 0.055, -0.06)
    g.add(parca(new THREE.SphereGeometry(0.02, 12, 12), M.govde, 0.15, 0.64, -0.05))
  } else {
    g.add(yatay(parca(new THREE.CylinderGeometry(0.018, 0.018, 0.004, 16), siyah, 0, 0.71, 0.048)))
    g.add(parca(new RoundedBoxGeometry(0.22, 0.44, 0.035, 3, 0.07), M.koyu, 0.22, 0.5, -0.058))
    for (const y of [0.63, 0.49]) mercek(g, M, 0.22, y, 0.06, -0.08)
    mercek(g, M, 0.22, 0.37, 0.035, -0.08)
    g.add(parca(new THREE.SphereGeometry(0.02, 12, 12), M.govde, 0.1, 0.63, -0.055))
  }
  // Arka kamera, arkadan bakınca sol üstte (önden bakınca sağ üst, x > 0)
  // Yan tuşlar ve şarj girişi
  g.add(parca(new RoundedBoxGeometry(0.02, 0.2, 0.03, 2, 0.01), M.metal, 0.405, 0.35, 0))
  g.add(parca(new RoundedBoxGeometry(0.02, 0.12, 0.03, 2, 0.01), M.metal, -0.405, 0.4, 0))
  g.add(parca(new RoundedBoxGeometry(0.16, 0.02, 0.035, 2, 0.008), M.vurgu, 0, -0.825, 0))
  return g
}

/** Kapaklı / katlanır telefon: yarı açık durur. */
function katlanirTelefon(M) {
  const g = new THREE.Group()
  const alt = new THREE.Group()
  alt.add(parca(new RoundedBoxGeometry(0.8, 0.84, 0.08, 4, 0.1), M.koyu, 0, -0.42, 0))
  alt.add(parca(new THREE.PlaneGeometry(0.72, 0.76), M.cam, 0, -0.42, 0.041))
  alt.add(parca(new RoundedBoxGeometry(0.16, 0.02, 0.035, 2, 0.008), M.vurgu, 0, -0.845, 0))
  g.add(alt)
  const ust = new THREE.Group()
  ust.add(parca(new RoundedBoxGeometry(0.8, 0.84, 0.08, 4, 0.1), M.koyu, 0, 0.42, 0))
  ust.add(parca(new THREE.PlaneGeometry(0.72, 0.76), M.cam, 0, 0.42, 0.041))
  for (const x of [0.2, 0.05]) {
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

function kulaklik(M, urun, bicim) {
  if (bicim === 'kulak-ustu') return kulakUstu(M)
  if (bicim === 'kablolu') return kabloluKulaklik(M)
  // Kulak içi: kapalı şarj kutusu ve yanında ayakta duran iki kulaklık
  const g = new THREE.Group()
  g.add(parca(new RoundedBoxGeometry(0.9, 0.7, 0.42, 5, 0.2), M.govde, -0.35, -0.25, 0))
  g.add(parca(new THREE.SphereGeometry(0.025, 16, 16), M.ana, -0.35, -0.2, 0.21)) // ışık
  for (const [x, yon] of [[0.42, -1], [0.8, 1]]) {
    const tane = new THREE.Group()
    tane.add(parca(new THREE.SphereGeometry(0.15, 32, 32), M.govde))
    tane.add(parca(new THREE.SphereGeometry(0.075, 24, 24), M.koyu, yon * 0.1, 0.02, 0.06)) // kulağa giren uç
    tane.add(parca(new THREE.CapsuleGeometry(0.045, 0.34, 8, 16), M.govde, 0, -0.28, 0))
    tane.position.set(x, -0.08, 0)
    tane.rotation.z = yon * 0.12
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
    tane.add(parca(new THREE.SphereGeometry(0.19, 32, 32), M.govde))
    tane.add(parca(new THREE.SphereGeometry(0.1, 24, 24), M.lastik, 0, 0.02, 0.13))
    tane.add(parca(new THREE.CapsuleGeometry(0.06, 0.16, 8, 16), M.govde, 0, -0.22, -0.02))
    tane.position.set(yon * 0.3, 0.5, 0)
    tane.rotation.z = yon * 0.3
    g.add(tane)
    const kol = new THREE.CatmullRomCurve3([v(yon * 0.36, 0.22), v(yon * 0.26, 0.04, 0.08), v(yon * 0.07, -0.06, 0.06), ayrim])
    g.add(new THREE.Mesh(new THREE.TubeGeometry(kol, 60, 0.03, 10, false), M.govde))
  }
  g.add(parca(new RoundedBoxGeometry(0.1, 0.16, 0.1, 2, 0.03), M.ana, ayrim.x, ayrim.y - 0.04, ayrim.z))
  const ana = new THREE.CatmullRomCurve3([ayrim, v(0.14, -0.35, 0.08), v(-0.08, -0.52, -0.04), v(0, -0.66, 0)])
  g.add(new THREE.Mesh(new THREE.TubeGeometry(ana, 80, 0.032, 10, false), M.govde))
  g.add(boru(v(0, -0.66), v(0, -0.86), 0.06, M.govde))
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

function sarjKablosu(M, urun, bicim) {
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
  g.add(new THREE.Mesh(new THREE.TubeGeometry(egri, 200, 0.06, 16, false), M.govde))
  g.add(parca(new THREE.TorusGeometry(0.07, 0.03, 10, 24), M.ana, egri.getPointAt(0.5).x, egri.getPointAt(0.5).y, egri.getPointAt(0.5).z)) // kablo bağı
  for (const t of [0, 1]) {
    const nokta = egri.getPointAt(t)
    const yon = egri.getTangentAt(t).multiplyScalar(t === 0 ? -1 : 1)
    const fis = new THREE.Group()
    fis.add(parca(new RoundedBoxGeometry(0.16, 0.32, 0.1, 3, 0.04), M.govde, 0, 0.14, 0))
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
  g.add(parca(new RoundedBoxGeometry(0.75, 0.75, 0.62, 5, 0.12), M.govde))
  g.add(parca(new RoundedBoxGeometry(0.2, 0.08, 0.02, 2, 0.03), M.koyu, 0, 0, 0.312)) // USB-C girişi
  g.add(parca(new THREE.CircleGeometry(0.035, 20), M.ana, 0, -0.22, 0.311))
  for (const x of [-0.13, 0.13]) {
    const uc = parca(new THREE.CylinderGeometry(0.04, 0.04, 0.34, 16), M.metal, x, 0, -0.47)
    uc.rotation.x = Math.PI / 2
    g.add(uc)
  }
  return g
}

function bisiklet(M, urun, bicim) {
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

function diger(M) {
  const g = new THREE.Group()
  // Onar'ın simgesi olan somun
  const somun = parca(new THREE.CylinderGeometry(0.6, 0.6, 0.32, 6), M.vurgu)
  somun.rotation.x = Math.PI / 2
  g.add(somun)
  g.add(parca(new THREE.TorusGeometry(0.26, 0.06, 16, 48), M.koyu, 0, 0, 0.17))
  return g
}


// ==========================================================
// Ev eşyaları (bilgisayar, beyaz eşya, ev aleti, tesisat, elektrik, mobilya, giyim)
// Her biçimin kendi modeli var. "baska" biçimi ya da bilinmeyen biçim için model yok:
// ekranda gencin kendi fotoğrafı gösterilir (bkz. modelListesi.js).
// ==========================================================

const v3 = (x, y, z = 0) => new THREE.Vector3(x, y, z)
const yatay = (m) => { m.rotation.x = Math.PI / 2; return m }
const yanYatay = (m) => { m.rotation.z = Math.PI / 2; return m }

function dizustu(M) {
  const g = new THREE.Group()
  g.add(parca(new RoundedBoxGeometry(1.5, 0.06, 1.0, 3, 0.025), M.metal))
  g.add(parca(new THREE.BoxGeometry(1.3, 0.012, 0.46), M.koyu, 0, 0.033, -0.12))
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 12; c++) {
      g.add(parca(new RoundedBoxGeometry(0.085, 0.02, 0.085, 2, 0.01), M.lastik, -0.578 + c * 0.105, 0.045, -0.3 + r * 0.105))
    }
  }
  g.add(parca(new RoundedBoxGeometry(0.46, 0.008, 0.26, 2, 0.004), M.cam, 0, 0.032, 0.3))
  const kapak = new THREE.Group()
  kapak.add(parca(new RoundedBoxGeometry(1.5, 0.98, 0.04, 3, 0.02), M.metal, 0, 0.49, 0))
  kapak.add(parca(new THREE.PlaneGeometry(1.38, 0.86), M.cam, 0, 0.5, 0.021))
  kapak.position.set(0, 0.03, -0.5)
  kapak.rotation.x = -0.22
  g.add(kapak)
  return g
}

function klavye(M) {
  const g = new THREE.Group()
  g.add(parca(new RoundedBoxGeometry(1.9, 0.08, 0.66, 3, 0.03), M.koyu))
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 14; c++) {
      if (r === 0 && c >= 4 && c <= 9) continue // boşluk tuşu satırı
      const vurgu = r === 2 && c === 2 // yerinden çıkmış tuş gibi duran sarı tuş
      g.add(parca(new RoundedBoxGeometry(0.105, vurgu ? 0.07 : 0.05, 0.105, 2, 0.02), vurgu ? M.vurgu : M.govde, -0.845 + c * 0.13, vurgu ? 0.11 : 0.065, 0.22 - r * 0.13))
    }
  }
  g.add(parca(new RoundedBoxGeometry(0.76, 0.05, 0.105, 2, 0.02), M.govde, 0, 0.065, 0.22))
  return g
}

function mouse(M) {
  const g = new THREE.Group()
  const govde = parca(new THREE.SphereGeometry(0.5, 40, 32, 0, Math.PI * 2, 0, Math.PI / 2), M.govde)
  govde.scale.set(0.56, 0.42, 1)
  g.add(govde)
  const alt = parca(new THREE.CylinderGeometry(0.28, 0.28, 0.03, 32), M.koyu, 0, -0.01, 0)
  alt.scale.set(1, 1, 1.78)
  g.add(alt)
  g.add(yanYatay(parca(new THREE.CylinderGeometry(0.05, 0.05, 0.045, 20), M.vurgu, 0, 0.19, -0.2)))
  const kablo = new THREE.CatmullRomCurve3([v3(0, 0.03, -0.49), v3(0, 0.04, -0.7), v3(0.15, 0.02, -0.9), v3(0.1, 0, -1.1)])
  g.add(new THREE.Mesh(new THREE.TubeGeometry(kablo, 40, 0.025, 8, false), M.koyu))
  return g
}

function ekranli(M, genislik, yukseklik, ayakli) {
  const g = new THREE.Group()
  g.add(parca(new RoundedBoxGeometry(genislik, yukseklik, 0.07, 3, 0.025), M.koyu))
  g.add(parca(new THREE.PlaneGeometry(genislik - 0.08, yukseklik - 0.08), M.cam, 0, 0, 0.036))
  const alt = -yukseklik / 2
  if (ayakli) {
    for (const x of [-genislik * 0.38, genislik * 0.38]) {
      g.add(boru(v3(x, alt, 0), v3(x - Math.sign(x) * 0.08, alt - 0.22, 0.12), 0.03, M.koyu))
    }
  } else {
    g.add(boru(v3(0, alt + 0.1, -0.06), v3(0, alt - 0.32, -0.1), 0.05, M.metal))
    g.add(parca(new RoundedBoxGeometry(0.62, 0.04, 0.36, 2, 0.015), M.metal, 0, alt - 0.34, -0.04))
  }
  return g
}

function camasirMakinesi(M) {
  const g = new THREE.Group()
  g.add(parca(new RoundedBoxGeometry(1.2, 1.4, 1.1, 4, 0.06), M.govde))
  g.add(parca(new THREE.BoxGeometry(1.14, 0.24, 0.02), M.koyu, 0, 0.53, 0.551))
  g.add(parca(new RoundedBoxGeometry(0.32, 0.13, 0.04, 2, 0.015), M.govde, -0.36, 0.53, 0.57))
  g.add(yatay(parca(new THREE.CylinderGeometry(0.08, 0.08, 0.05, 24), M.metal, 0.34, 0.53, 0.57)))
  g.add(parca(new THREE.CircleGeometry(0.03, 16), M.vurgu, 0.1, 0.53, 0.562))
  g.add(parca(new THREE.TorusGeometry(0.34, 0.06, 16, 48), M.metal, 0, -0.1, 0.56))
  g.add(parca(new THREE.CircleGeometry(0.31, 40), M.cam, 0, -0.1, 0.556))
  g.add(parca(new RoundedBoxGeometry(0.2, 0.13, 0.02, 2, 0.01), M.koyu, 0.4, -0.58, 0.556)) // pompa filtresi kapağı
  for (const [x, z] of [[-0.5, -0.45], [0.5, -0.45], [-0.5, 0.45], [0.5, 0.45]]) {
    g.add(parca(new THREE.CylinderGeometry(0.06, 0.07, 0.06, 16), M.lastik, x, -0.73, z))
  }
  return g
}

function buzdolabi(M) {
  const g = new THREE.Group()
  g.add(parca(new RoundedBoxGeometry(1.0, 2.0, 0.9, 4, 0.06), M.govde))
  g.add(parca(new THREE.BoxGeometry(0.98, 0.016, 0.02), M.koyu, 0, 0.32, 0.452))
  for (const [y1, y2] of [[0.48, 0.86], [-0.05, 0.2]]) g.add(boru(v3(0.38, y1, 0.5), v3(0.38, y2, 0.5), 0.025, M.metal))
  for (const y of [0.48, 0.86, -0.05, 0.2]) g.add(boru(v3(0.38, y, 0.45), v3(0.38, y, 0.5), 0.018, M.metal))
  g.add(parca(new RoundedBoxGeometry(0.22, 0.12, 0.02, 2, 0.01), M.cam, -0.2, 0.7, 0.455))
  g.add(parca(new THREE.CircleGeometry(0.02, 12), M.vurgu, -0.2, 0.7, 0.467))
  g.add(parca(new THREE.BoxGeometry(0.9, 0.08, 0.02), M.koyu, 0, -0.93, 0.452))
  return g
}

function bulasikMakinesi(M) {
  const g = new THREE.Group()
  g.add(parca(new RoundedBoxGeometry(1.0, 1.4, 1.0, 4, 0.05), M.govde))
  g.add(parca(new THREE.BoxGeometry(0.98, 0.16, 0.02), M.koyu, 0, 0.6, 0.501))
  for (let i = 0; i < 4; i++) g.add(parca(new THREE.CircleGeometry(0.025, 12), i === 0 ? M.vurgu : M.ana, -0.3 + i * 0.12, 0.6, 0.513))
  g.add(boru(v3(-0.3, 0.42, 0.54), v3(0.3, 0.42, 0.54), 0.025, M.metal))
  for (const x of [-0.3, 0.3]) g.add(boru(v3(x, 0.42, 0.5), v3(x, 0.42, 0.54), 0.018, M.metal))
  g.add(parca(new THREE.BoxGeometry(0.98, 0.1, 0.02), M.koyu, 0, -0.64, 0.501))
  return g
}

function firin(M) {
  const g = new THREE.Group()
  g.add(parca(new RoundedBoxGeometry(1.3, 1.0, 1.0, 4, 0.05), M.govde))
  g.add(parca(new THREE.BoxGeometry(1.26, 0.2, 0.02), M.koyu, 0, 0.37, 0.501))
  for (const x of [-0.45, -0.25, 0.25, 0.45]) g.add(yatay(parca(new THREE.CylinderGeometry(0.055, 0.055, 0.05, 20), M.metal, x, 0.37, 0.52)))
  g.add(parca(new RoundedBoxGeometry(0.2, 0.08, 0.02, 2, 0.01), M.cam, 0, 0.37, 0.512))
  g.add(boru(v3(-0.45, 0.2, 0.56), v3(0.45, 0.2, 0.56), 0.025, M.metal))
  for (const x of [-0.45, 0.45]) g.add(boru(v3(x, 0.2, 0.5), v3(x, 0.2, 0.56), 0.018, M.metal))
  g.add(parca(new RoundedBoxGeometry(0.9, 0.42, 0.02, 2, 0.02), M.cam, 0, -0.14, 0.505))
  return g
}

function suIsitici(M) {
  const g = new THREE.Group()
  g.add(parca(new THREE.CylinderGeometry(0.5, 0.5, 0.08, 40), M.koyu, 0, -0.52, 0))
  g.add(parca(new THREE.CylinderGeometry(0.36, 0.46, 0.9, 40), M.metal, 0, -0.03, 0))
  g.add(parca(new THREE.CylinderGeometry(0.3, 0.36, 0.06, 40), M.koyu, 0, 0.45, 0))
  g.add(parca(new THREE.SphereGeometry(0.06, 16, 16), M.vurgu, 0, 0.5, 0))
  const sap = parca(new THREE.TorusGeometry(0.3, 0.055, 12, 32, Math.PI), M.koyu, 0.42, 0.03, 0)
  sap.rotation.z = -Math.PI / 2
  g.add(sap)
  const emzik = parca(new THREE.ConeGeometry(0.09, 0.28, 20), M.metal, -0.48, 0.25, 0)
  emzik.rotation.z = Math.PI / 2.6
  g.add(emzik)
  g.add(parca(new RoundedBoxGeometry(0.06, 0.4, 0.04, 2, 0.02), M.ana, 0, -0.05, 0.42)) // su seviyesi penceresi
  return g
}

function supurge(M) {
  const g = new THREE.Group()
  g.add(parca(new RoundedBoxGeometry(0.7, 0.45, 0.95, 4, 0.18), M.ana, -0.6, -0.3, 0))
  g.add(parca(new THREE.SphereGeometry(0.14, 20, 16), M.koyu, -0.6, -0.06, 0.25)) // hazne kapağı
  for (const z of [-0.36, 0.36]) g.add(yanYatay(parca(new THREE.CylinderGeometry(0.17, 0.17, 0.08, 28), M.lastik, -0.6, -0.36, z)))
  const hortum = new THREE.CatmullRomCurve3([v3(-0.6, -0.2, -0.5), v3(-0.45, 0.25, -0.65), v3(0.05, 0.5, -0.45), v3(0.25, 0.55, -0.1)])
  g.add(new THREE.Mesh(new THREE.TubeGeometry(hortum, 60, 0.06, 12, false), M.koyu))
  g.add(boru(v3(0.25, 0.55, -0.1), v3(0.75, -0.5, 0.2), 0.04, M.metal))
  g.add(parca(new RoundedBoxGeometry(0.5, 0.08, 0.2, 2, 0.03), M.koyu, 0.78, -0.55, 0.2))
  return g
}

function utu(M) {
  const g = new THREE.Group()
  const sekil = new THREE.Shape()
  sekil.moveTo(-0.55, -0.3)
  sekil.lineTo(0.25, -0.3)
  sekil.quadraticCurveTo(0.6, -0.15, 0.7, 0)
  sekil.quadraticCurveTo(0.6, 0.15, 0.25, 0.3)
  sekil.lineTo(-0.55, 0.3)
  sekil.lineTo(-0.55, -0.3)
  const taban = new THREE.Mesh(new THREE.ExtrudeGeometry(sekil, { depth: 0.06, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 3 }), M.metal)
  taban.rotation.x = -Math.PI / 2
  g.add(taban)
  const ust = new THREE.Mesh(new THREE.ExtrudeGeometry(sekil, { depth: 0.16, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 4 }), M.ana)
  ust.rotation.x = -Math.PI / 2
  ust.scale.set(0.9, 0.85, 1)
  ust.position.set(-0.04, 0.1, 0)
  g.add(ust)
  g.add(boru(v3(-0.4, 0.5, 0), v3(0.3, 0.5, 0), 0.06, M.koyu))
  g.add(boru(v3(0.25, 0.32, 0), v3(0.3, 0.5, 0), 0.05, M.koyu))
  g.add(boru(v3(-0.45, 0.3, 0), v3(-0.4, 0.5, 0), 0.05, M.koyu))
  g.add(parca(new THREE.CylinderGeometry(0.06, 0.06, 0.03, 20), M.vurgu, -0.05, 0.36, 0))
  return g
}

function musluk(M) {
  const g = new THREE.Group()
  g.add(parca(new RoundedBoxGeometry(1.4, 0.08, 0.9, 3, 0.03), M.govde, 0, -0.68, 0.15))
  g.add(parca(new THREE.CylinderGeometry(0.13, 0.15, 0.08, 32), M.metal, 0, -0.6, 0))
  g.add(parca(new THREE.CylinderGeometry(0.09, 0.1, 0.62, 32), M.metal, 0, -0.27, 0))
  const agiz = new THREE.CatmullRomCurve3([v3(0, 0, 0), v3(0, 0.3, 0.02), v3(0.12, 0.45, 0.04), v3(0.35, 0.4, 0.04), v3(0.48, 0.18, 0.04)])
  g.add(new THREE.Mesh(new THREE.TubeGeometry(agiz, 60, 0.055, 16, false), M.metal))
  g.add(parca(new THREE.CylinderGeometry(0.06, 0.06, 0.07, 20), M.vurgu, 0.49, 0.12, 0.04)) // perlatör
  g.add(boru(v3(0, -0.02, 0), v3(-0.32, 0.12, 0), 0.035, M.metal)) // kol
  g.add(parca(new THREE.SphereGeometry(0.05, 16, 16), M.metal, -0.33, 0.125, 0))
  const damla = parca(new THREE.SphereGeometry(0.035, 16, 16), M.ana, 0.49, -0.08, 0.04)
  damla.scale.set(1, 1.4, 1)
  g.add(damla)
  return g
}

function lavabo(M) {
  const g = new THREE.Group()
  g.add(parca(new RoundedBoxGeometry(1.3, 0.32, 0.9, 4, 0.08), M.govde))
  const hazne = parca(new THREE.CircleGeometry(0.4, 40), M.metal, 0, 0.162, 0.08)
  hazne.rotation.x = -Math.PI / 2
  hazne.scale.set(1.3, 1, 1)
  g.add(hazne)
  const gider = parca(new THREE.CircleGeometry(0.06, 24), M.koyu, 0, 0.164, 0.08)
  gider.rotation.x = -Math.PI / 2
  g.add(gider)
  g.add(parca(new THREE.CylinderGeometry(0.05, 0.06, 0.2, 20), M.metal, 0, 0.26, -0.36))
  g.add(boru(v3(0, 0.36, -0.36), v3(0, 0.36, -0.18), 0.035, M.metal))
  // Sifon (tıkanmanın çoğu burada)
  g.add(boru(v3(0, -0.16, 0.08), v3(0, -0.5, 0.08), 0.05, M.metal))
  const u = parca(new THREE.TorusGeometry(0.12, 0.05, 12, 24, Math.PI), M.vurgu, 0.12, -0.5, 0.08)
  u.rotation.z = Math.PI
  g.add(u)
  g.add(boru(v3(0.24, -0.5, 0.08), v3(0.24, -0.34, 0.08), 0.05, M.metal))
  g.add(boru(v3(0.24, -0.34, 0.08), v3(0.24, -0.34, -0.45), 0.05, M.metal))
  return g
}

function klozet(M) {
  const g = new THREE.Group()
  const kase = parca(new THREE.CylinderGeometry(0.4, 0.28, 0.6, 40), M.govde, 0, -0.2, 0.1)
  kase.scale.set(1, 1, 1.3)
  g.add(kase)
  const oturak = parca(new THREE.TorusGeometry(0.33, 0.05, 12, 40), M.govde, 0, 0.12, 0.1)
  oturak.rotation.x = Math.PI / 2
  oturak.scale.set(1, 1.3, 1)
  g.add(oturak)
  g.add(parca(new RoundedBoxGeometry(0.8, 0.7, 0.3, 3, 0.05), M.govde, 0, 0.35, -0.48))
  g.add(parca(new RoundedBoxGeometry(0.84, 0.05, 0.34, 2, 0.02), M.govde, 0, 0.72, -0.48))
  g.add(parca(new THREE.CylinderGeometry(0.07, 0.07, 0.03, 24), M.metal, 0, 0.76, -0.48))
  return g
}

function kombi(M) {
  const g = new THREE.Group()
  g.add(parca(new RoundedBoxGeometry(0.8, 1.1, 0.36, 4, 0.05), M.govde))
  g.add(parca(new RoundedBoxGeometry(0.5, 0.18, 0.02, 2, 0.02), M.cam, 0, -0.32, 0.18))
  g.add(parca(new THREE.CircleGeometry(0.03, 16), M.vurgu, -0.15, -0.32, 0.192))
  for (const x of [0.1, 0.2]) g.add(yatay(parca(new THREE.CylinderGeometry(0.035, 0.035, 0.04, 16), M.koyu, x, -0.32, 0.2)))
  for (let i = 0; i < 4; i++) g.add(boru(v3(-0.27 + i * 0.18, -0.55, 0), v3(-0.27 + i * 0.18, -0.9, 0), 0.03, i === 1 ? M.vurgu : M.metal))
  return g
}

function priz(M) {
  const g = new THREE.Group()
  g.add(parca(new RoundedBoxGeometry(0.9, 0.9, 0.08, 4, 0.06), M.govde))
  g.add(yatay(parca(new THREE.CylinderGeometry(0.3, 0.3, 0.06, 40), M.govde, 0, 0, 0.05)))
  for (const x of [-0.12, 0.12]) g.add(yatay(parca(new THREE.CylinderGeometry(0.035, 0.035, 0.02, 16), M.koyu, x, 0, 0.08)))
  for (const y of [-0.27, 0.27]) g.add(parca(new RoundedBoxGeometry(0.1, 0.05, 0.03, 2, 0.01), M.metal, 0, y, 0.07)) // topraklama
  g.add(parca(new THREE.CircleGeometry(0.02, 12), M.vurgu, 0.34, -0.34, 0.042))
  return g
}

function ampul(M) {
  const g = new THREE.Group()
  const profil = [v3(0, 0.95), v3(0.22, 0.92), v3(0.4, 0.8), v3(0.48, 0.6), v3(0.45, 0.38), v3(0.3, 0.16), v3(0.2, 0.02), v3(0.19, -0.02)].map((p) => new THREE.Vector2(p.x, p.y))
  g.add(new THREE.Mesh(new THREE.LatheGeometry(profil, 48), M.seffaf))
  g.add(parca(new THREE.TorusGeometry(0.1, 0.012, 8, 24), M.vurgu, 0, 0.45, 0))
  g.add(boru(v3(-0.05, 0.05), v3(-0.08, 0.42), 0.01, M.metal))
  g.add(boru(v3(0.05, 0.05), v3(0.08, 0.42), 0.01, M.metal))
  g.add(parca(new THREE.CylinderGeometry(0.19, 0.17, 0.3, 32), M.metal, 0, -0.17, 0))
  for (const y of [-0.08, -0.16, -0.24]) {
    const dis = parca(new THREE.TorusGeometry(0.185, 0.015, 8, 32), M.metal, 0, y, 0)
    dis.rotation.x = Math.PI / 2
    g.add(dis)
  }
  g.add(parca(new THREE.CylinderGeometry(0.08, 0.05, 0.06, 20), M.koyu, 0, -0.35, 0))
  return g
}

function lamba(M) {
  const g = new THREE.Group()
  g.add(parca(new THREE.CylinderGeometry(0.3, 0.34, 0.08, 36), M.koyu, 0, -0.8, 0))
  g.add(boru(v3(0, -0.76), v3(0, 0.25), 0.03, M.metal))
  const abajur = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.5, 0.5, 40, 1, true), new THREE.MeshStandardMaterial({ color: M.ana.color, roughness: 0.8, side: THREE.DoubleSide }))
  abajur.position.y = 0.38
  g.add(abajur)
  g.add(parca(new THREE.SphereGeometry(0.12, 20, 16), M.seffaf, 0, 0.28, 0))
  return g
}

function dolap(M) {
  const g = new THREE.Group()
  g.add(parca(new THREE.BoxGeometry(1.2, 2.0, 0.6), M.ahsap))
  for (const x of [-0.3, 0.3]) {
    g.add(parca(new THREE.BoxGeometry(0.585, 1.9, 0.03), M.ahsapAcik, x, 0.02, 0.315))
    g.add(boru(v3(x - Math.sign(x) * 0.22, 0.05, 0.36), v3(x - Math.sign(x) * 0.22, 0.4, 0.36), 0.018, M.metal))
    for (const y of [0.75, -0.7]) g.add(parca(new THREE.BoxGeometry(0.03, 0.1, 0.04), M.metal, x + Math.sign(x) * 0.29, y, 0.31)) // menteşe
  }
  for (const [x, z] of [[-0.55, -0.25], [0.55, -0.25], [-0.55, 0.25], [0.55, 0.25]]) g.add(parca(new THREE.CylinderGeometry(0.04, 0.04, 0.08, 12), M.koyu, x, -1.04, z))
  return g
}

function masa(M) {
  const g = new THREE.Group()
  g.add(parca(new RoundedBoxGeometry(1.7, 0.07, 0.9, 3, 0.02), M.ahsap, 0, 0.4, 0))
  for (const [x, z] of [[-0.75, -0.36], [0.75, -0.36], [-0.75, 0.36], [0.75, 0.36]]) g.add(boru(v3(x, 0.37, z), v3(x, -0.5, z), 0.035, M.koyu))
  return g
}

function sandalye(M) {
  const g = new THREE.Group()
  g.add(parca(new RoundedBoxGeometry(0.62, 0.06, 0.6, 3, 0.02), M.ahsap, 0, 0, 0))
  for (const [x, z] of [[-0.26, -0.25], [0.26, -0.25], [-0.26, 0.25], [0.26, 0.25]]) g.add(boru(v3(x, -0.03, z), v3(x, -0.6, z), 0.03, M.ahsapAcik))
  for (const x of [-0.26, 0.26]) g.add(boru(v3(x, 0.03, -0.27), v3(x, 0.72, -0.31), 0.028, M.ahsapAcik))
  g.add(parca(new RoundedBoxGeometry(0.6, 0.24, 0.05, 2, 0.02), M.ahsap, 0, 0.56, -0.3))
  return g
}

function raf(M) {
  const g = new THREE.Group()
  for (const x of [-0.6, 0.6]) g.add(parca(new THREE.BoxGeometry(0.05, 1.8, 0.4), M.ahsap, x, 0, 0))
  for (const y of [-0.88, -0.3, 0.3, 0.88]) g.add(parca(new THREE.BoxGeometry(1.15, 0.04, 0.38), M.ahsapAcik, 0, y, 0))
  g.add(parca(new THREE.BoxGeometry(1.2, 1.8, 0.02), M.ahsap, 0, 0, -0.2))
  const renkler = [M.ana, M.vurgu, M.koyu, M.govde]
  for (let i = 0; i < 7; i++) g.add(parca(new THREE.BoxGeometry(0.08, 0.36 - (i % 3) * 0.04, 0.3), renkler[i % 4], -0.5 + i * 0.1, -0.68 - (i % 3) * 0.02, 0))
  for (let i = 0; i < 5; i++) g.add(parca(new THREE.BoxGeometry(0.08, 0.34, 0.3), renkler[(i + 2) % 4], 0.1 + i * 0.09, 0.49, 0))
  return g
}

function ayakkabi(M) {
  const g = new THREE.Group()
  g.add(parca(new RoundedBoxGeometry(1.4, 0.12, 0.52, 4, 0.05), M.govde, 0, 0, 0)) // taban
  const ust = parca(new THREE.SphereGeometry(0.5, 40, 24, 0, Math.PI * 2, 0, Math.PI / 2), M.ana, 0.05, 0.05, 0)
  ust.scale.set(1.25, 0.8, 0.5)
  g.add(ust)
  g.add(parca(new THREE.CylinderGeometry(0.23, 0.25, 0.36, 36), M.ana, -0.4, 0.22, 0)) // topuk
  const agiz = parca(new THREE.CircleGeometry(0.18, 28), M.koyu, -0.4, 0.402, 0)
  agiz.rotation.x = -Math.PI / 2
  g.add(agiz)
  const yukseklik = (x) => 0.05 + 0.4 * Math.sqrt(1 - ((x - 0.05) / 0.625) ** 2)
  for (const x of [0, 0.1, 0.2, 0.3]) g.add(parca(new RoundedBoxGeometry(0.035, 0.025, 0.3, 2, 0.01), M.govde, x, yukseklik(x) + 0.005, 0))
  g.add(parca(new RoundedBoxGeometry(0.3, 0.04, 0.53, 2, 0.02), M.vurgu, 0.52, 0.03, 0)) // burun koruması
  return g
}

function mont(M) {
  const g = new THREE.Group()
  const s = new THREE.Shape()
  s.moveTo(-0.42, -0.7)
  s.lineTo(0.42, -0.7)
  s.lineTo(0.46, 0.45)
  s.quadraticCurveTo(0.35, 0.58, 0.14, 0.6)
  s.quadraticCurveTo(0, 0.5, -0.14, 0.6)
  s.quadraticCurveTo(-0.35, 0.58, -0.46, 0.45)
  s.lineTo(-0.42, -0.7)
  const govde = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.24, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 4 }), M.ana)
  govde.position.z = -0.12
  g.add(govde)
  for (const yon of [-1, 1]) {
    g.add(boru(v3(yon * 0.4, 0.4, 0), v3(yon * 0.82, -0.5, 0), 0.14, M.ana)) // kol
    g.add(parca(new THREE.SphereGeometry(0.14, 20, 16), M.ana, yon * 0.4, 0.4, 0))
    g.add(boru(v3(yon * 0.82, -0.5, 0), v3(yon * 0.86, -0.58, 0), 0.12, M.koyu)) // manşet
  }
  const yaka = parca(new THREE.TorusGeometry(0.17, 0.05, 12, 32, Math.PI), M.koyu, 0, 0.55, 0)
  yaka.rotation.x = -Math.PI / 2.4
  g.add(yaka)
  g.add(parca(new THREE.BoxGeometry(0.03, 1.2, 0.02), M.metal, 0, -0.08, 0.19)) // fermuar
  g.add(parca(new RoundedBoxGeometry(0.07, 0.11, 0.03, 2, 0.01), M.vurgu, 0, 0.18, 0.21)) // fermuar sürgüsü
  for (const x of [-0.24, 0.24]) g.add(parca(new THREE.BoxGeometry(0.18, 0.02, 0.02), M.koyu, x, -0.35, 0.19))
  return g
}

function canta(M) {
  const g = new THREE.Group()
  g.add(parca(new RoundedBoxGeometry(0.8, 1.0, 0.36, 5, 0.15), M.ana))
  g.add(parca(new RoundedBoxGeometry(0.6, 0.4, 0.14, 4, 0.06), M.koyu, 0, -0.22, 0.22))
  g.add(parca(new THREE.BoxGeometry(0.5, 0.015, 0.02), M.vurgu, 0, -0.03, 0.29))
  const sap = parca(new THREE.TorusGeometry(0.12, 0.03, 10, 24, Math.PI), M.koyu, 0, 0.5, 0)
  g.add(sap)
  for (const x of [-0.22, 0.22]) {
    const aski = new THREE.CatmullRomCurve3([v3(x, 0.42, -0.18), v3(x * 1.1, 0.1, -0.32), v3(x * 1.1, -0.3, -0.3), v3(x, -0.45, -0.18)])
    g.add(new THREE.Mesh(new THREE.TubeGeometry(aski, 30, 0.04, 8, false), M.koyu))
  }
  return g
}

function bavul(M) {
  const g = new THREE.Group()
  g.add(parca(new RoundedBoxGeometry(0.9, 1.3, 0.45, 4, 0.08), M.koyu))
  for (const x of [-0.22, 0, 0.22]) g.add(parca(new THREE.BoxGeometry(0.06, 1.24, 0.02), M.ana, x, 0, 0.23))
  for (const x of [-0.18, 0.18]) g.add(boru(v3(x, 0.65, -0.12), v3(x, 1.05, -0.12), 0.025, M.metal))
  g.add(boru(v3(-0.2, 1.05, -0.12), v3(0.2, 1.05, -0.12), 0.035, M.lastik))
  for (const [x, z] of [[-0.36, -0.15], [0.36, -0.15], [-0.36, 0.15], [0.36, 0.15]]) g.add(yanYatay(parca(new THREE.CylinderGeometry(0.06, 0.06, 0.04, 20), M.lastik, x, -0.72, z)))
  return g
}

const EV_MODELLERI = {
  bilgisayar: { dizustu, klavye, mouse, monitor: (M) => ekranli(M, 1.6, 0.95, false) },
  'beyaz-esya': { 'camasir-makinesi': camasirMakinesi, buzdolabi, 'bulasik-makinesi': bulasikMakinesi, firin },
  'ev-aleti': { 'su-isitici': suIsitici, supurge, utu, televizyon: (M) => ekranli(M, 2.0, 1.15, true) },
  tesisat: { musluk, lavabo, klozet, kombi },
  elektrik: { priz, ampul, lamba },
  mobilya: { dolap, masa, sandalye, raf },
  giyim: { ayakkabi, mont, canta, bavul },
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
export function modelKur(kategori, urun, bicim) {
  const ev = EV_MODELLERI[kategori]?.[bicim]
  if (ev) return ev(malzemeler(), urun)
  const ciz = CIZIMLER[kategori] ?? diger
  return ciz(malzemeler(), urun, bicim)
}
