'use client'

import { useEffect, useRef, useState } from 'react'
import type * as T from 'three'
import s from './Live3DDemo.module.css'
import {
  BUILDINGS,
  DEPTH,
  PODIUM_H,
  STATUS_COLOR,
  STATUS_LABEL,
  STEP_BACK,
  UNITS,
  UNIT_H,
  UNIT_W,
  formatPrice,
  type DemoLang,
  type Unit,
} from './scene3d-data'

/**
 * LA DÉMO 3D JOUABLE (4 décembre 2026). Nathan : « faut vraiment que dans mon
 * site web on appuie sur mes apps 3D ». Décision : apps 3D interactives pour
 * les promoteurs, Monténégro d'abord, preuve = une démo fictive neuve
 * (natesystem-os/brain/decisions/2026-12-04-3d-apps-real-estate-developers.md).
 *
 * Une résidence fictive en bord de mer (scene3d-data.ts) : on tourne autour,
 * on touche un appartement, on filtre, on change l'heure, on se place sur la
 * terrasse pour voir la vue.
 *
 * Vitesse : rien de la 3D n'est dans la page au chargement. La page sert une
 * affiche en HTML ; three.js n'est téléchargé que quand la maquette approche
 * de l'écran, et le rendu s'arrête quand elle en sort.
 *
 * Défilement : la molette fait défiler la page (Ctrl ou Cmd + molette zoome),
 * et sur téléphone un doigt fait défiler, deux doigts tournent. Des boutons
 * tournent et zooment pour qui ne connaît pas les gestes.
 */

type Filter = 'all' | 'available' | 2 | 3 | 4
type Time = 'morning' | 'noon' | 'sunset'
type Api = {
  style: (filter: Filter, selected: string | null, hover: string | null) => void
  time: (t: Time) => void
  view: (id: string | null) => void
  orbit: (deg: number) => void
  zoom: (factor: number) => void
  reset: () => void
}

const SKY: Record<Time, { css: string; fog: string; sun: [number, number, number]; sunColor: string; sunI: number; hemiSky: string; hemiGround: string; hemiI: number; sea: string; glow: number }> = {
  morning: { css: 'linear-gradient(180deg, #a9cbe6 0%, #dfe7ec 55%, #f3e9dc 100%)', fog: '#e6e6e2', sun: [70, 45, 40], sunColor: '#fff0d4', sunI: 2.4, hemiSky: '#d6e6f2', hemiGround: '#d9ccb4', hemiI: 1.15, sea: '#6f9fba', glow: 0 },
  noon: { css: 'linear-gradient(180deg, #78aee2 0%, #c9def0 60%, #eef3f6 100%)', fog: '#e3ecf2', sun: [20, 90, 30], sunColor: '#ffffff', sunI: 2.7, hemiSky: '#e3eef8', hemiGround: '#d6cbb7', hemiI: 1.2, sea: '#4f8fb3', glow: 0 },
  sunset: { css: 'linear-gradient(180deg, #6a76a3 0%, #e29c78 58%, #f6c08c 100%)', fog: '#e7b294', sun: [-80, 22, 40], sunColor: '#ffb784', sunI: 2.3, hemiSky: '#f8cfae', hemiGround: '#8d7c80', hemiI: 1.05, sea: '#6a86ab', glow: 0.9 },
}

const OVERVIEW = { pos: [62, 40, 78] as [number, number, number], target: [0, 6, -2] as [number, number, number] }

export default function Live3DDemo({ lang, caption }: { lang: DemoLang; caption: string }) {
  const stageRef = useRef<HTMLDivElement>(null)
  const apiRef = useRef<Api | null>(null)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [filter, setFilter] = useState<Filter>('all')
  const [time, setTime] = useState<Time>('morning')
  const [selected, setSelected] = useState<string | null>(null)
  const [hover, setHover] = useState<string | null>(null)
  const [viewing, setViewing] = useState<string | null>(null)
  const [touched, setTouched] = useState(false)
  const [coarse, setCoarse] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const viewingRef = useRef<string | null>(null)
  viewingRef.current = viewing

  const tt = (fr: string, en: string) => (lang === 'fr' ? fr : en)
  const unit = selected ? UNITS.find((u) => u.id === selected) : undefined
  const available = UNITS.filter((u) => u.status === 'available').length

  useEffect(() => {
    setCoarse(window.matchMedia('(pointer: coarse)').matches)
  }, [])

  /* La scène : construite quand la maquette approche de l'écran. */
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    let disposed = false
    let cleanup: (() => void) | null = null

    const start = async () => {
      try {
        const THREE = await import('three')
        const { OrbitControls } = await import('three/examples/jsm/controls/OrbitControls.js')
        if (disposed) return
        cleanup = buildScene(THREE, OrbitControls, stage, {
          onPick: (id) => {
            if (viewingRef.current) return
            setSelected(id)
          },
          onHover: setHover,
          onTouch: () => setTouched(true),
          apiRef,
        })
        setReady(true)
      } catch {
        setFailed(true)
      }
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect()
          void start()
        }
      },
      { rootMargin: '300px' }
    )
    io.observe(stage)
    return () => {
      disposed = true
      io.disconnect()
      cleanup?.()
    }
  }, [])

  useEffect(() => {
    apiRef.current?.style(filter, selected, hover)
  }, [filter, selected, hover, ready])

  useEffect(() => {
    apiRef.current?.time(time)
  }, [time, ready])

  const say = (text: string) => {
    setToast(text)
    window.setTimeout(() => setToast((cur) => (cur === text ? null : cur)), 2800)
  }

  const openView = (u: Unit) => {
    setTouched(true)
    setViewing(u.id)
    apiRef.current?.view(u.id)
  }
  const closeView = () => {
    setViewing(null)
    apiRef.current?.view(null)
  }

  const FILTERS: { key: Filter; label: string }[] = [
    { key: 'all', label: tt('Tous', 'All') },
    { key: 'available', label: tt('Disponibles', 'Available') },
    { key: 2, label: tt('2 chambres', '2 bedrooms') },
    { key: 3, label: tt('3 chambres', '3 bedrooms') },
    { key: 4, label: tt('Penthouses', 'Penthouses') },
  ]
  const TIMES: { key: Time; label: string }[] = [
    { key: 'morning', label: tt('Matin', 'Morning') },
    { key: 'noon', label: tt('Midi', 'Noon') },
    { key: 'sunset', label: tt('Soir', 'Sunset') },
  ]

  return (
    <figure className={s.wrap}>
      <div className={s.frame}>
        <div className={s.bar} aria-hidden="true">
          <span className={s.dot} />
          <span className={s.dot} />
          <span className={s.dot} />
          <span className={`font-sans ${s.host}`}>residence-vela.demo</span>
        </div>

        <div ref={stageRef} className={s.stage} style={{ background: SKY[time].css }} onPointerDownCapture={() => setTouched(true)}>
          {/* L'affiche, servie dans la page : visible tant que la 3D n'est pas prête. */}
          <div className={`${s.poster} ${ready ? s.posterHidden : ''}`} aria-hidden={ready}>
            <svg viewBox="0 0 400 200" className={s.posterArt} aria-hidden="true">
              <path d="M0 150 C 80 120, 150 128, 210 112 S 330 96, 400 118" fill="none" stroke="rgba(31,29,27,0.25)" strokeWidth="1.2" />
              <g fill="none" stroke="rgba(31,29,27,0.55)" strokeWidth="1.3">
                <path d="M70 150 V110 H140 V150 M75 110 V96 H135 V110 M80 96 V84 H130 V96" />
                <path d="M160 150 V100 H250 V150 M165 100 V86 H245 V100 M170 86 V73 H240 V86 M175 73 V61 H235 V73" />
                <path d="M270 150 V110 H340 V150 M275 110 V96 H335 V110 M280 96 V84 H330 V96" />
              </g>
              <path d="M0 165 H400" stroke="rgba(47,111,143,0.5)" strokeWidth="1.2" />
            </svg>
            <p className={`font-sans ${s.posterText}`}>
              {failed ? tt('La 3D n’est pas disponible sur cet appareil.', '3D is not available on this device.') : tt('Chargement de la maquette 3D…', 'Loading the 3D model…')}
            </p>
          </div>

          {ready && (
            <>
              <div className={s.head}>
                <p className={`font-serif ${s.brand}`}>Résidence Vela</p>
                <p className={`font-sans ${s.count}`}>
                  {tt(`${UNITS.length} appartements · ${available} disponibles`, `${UNITS.length} apartments · ${available} available`)}
                </p>
              </div>

              <div className={s.times} role="group" aria-label={tt('Heure de la journée', 'Time of day')}>
                {TIMES.map((x) => (
                  <button key={x.key} type="button" className={`font-sans ${s.chip} ${time === x.key ? s.chipOn : ''}`} onClick={() => setTime(x.key)}>
                    {x.label}
                  </button>
                ))}
              </div>

              {!viewing && (
                <div className={s.tools}>
                  <button type="button" className={s.tool} onClick={() => apiRef.current?.orbit(-35)} aria-label={tt('Tourner à gauche', 'Turn left')}>⟲</button>
                  <button type="button" className={s.tool} onClick={() => apiRef.current?.orbit(35)} aria-label={tt('Tourner à droite', 'Turn right')}>⟳</button>
                  <button type="button" className={`${s.tool} ${s.toolZoom}`} onClick={() => apiRef.current?.zoom(0.78)} aria-label={tt('Zoomer', 'Zoom in')}>+</button>
                  <button type="button" className={`${s.tool} ${s.toolZoom}`} onClick={() => apiRef.current?.zoom(1.28)} aria-label={tt('Dézoomer', 'Zoom out')}>−</button>
                  <button type="button" className={s.tool} onClick={() => { setSelected(null); apiRef.current?.reset() }} aria-label={tt('Revenir à la vue d’ensemble', 'Back to the overview')}>⌂</button>
                </div>
              )}

              {!viewing && (
                <div className={s.filters} role="group" aria-label={tt('Filtrer les appartements', 'Filter apartments')}>
                  {FILTERS.map((f) => (
                    <button key={String(f.key)} type="button" className={`font-sans ${s.chip} ${filter === f.key ? s.chipOn : ''}`} onClick={() => setFilter(f.key)}>
                      {f.label}
                    </button>
                  ))}
                </div>
              )}

              {!viewing && (
                <div className={`font-sans ${s.legend}`} aria-hidden="true">
                  {(['available', 'reserved', 'sold'] as const).map((k) => (
                    <span key={k}>
                      <i style={{ background: STATUS_COLOR[k] }} />
                      {STATUS_LABEL[k][lang]}
                    </span>
                  ))}
                </div>
              )}

              {!touched && !viewing && (
                <p className={`font-sans ${s.hint}`}>
                  {coarse
                    ? tt('Deux doigts pour tourner · touchez un appartement', 'Two fingers to turn · tap an apartment')
                    : tt('Glissez pour tourner · cliquez sur un appartement', 'Drag to turn · click an apartment')}
                </p>
              )}

              {viewing && (
                <div className={s.viewBar}>
                  <p className="font-sans">{tt(`La vue depuis la terrasse de ${viewing}`, `The view from the terrace of ${viewing}`)}</p>
                  <button type="button" className={`font-sans ${s.btn}`} onClick={closeView}>
                    ← {tt('Retour à la maquette', 'Back to the model')}
                  </button>
                </div>
              )}

              {unit && !viewing && (
                <div className={s.panel} role="dialog" aria-label={tt(`Appartement ${unit.id}`, `Apartment ${unit.id}`)}>
                  <button type="button" className={s.close} onClick={() => setSelected(null)} aria-label={tt('Fermer', 'Close')}>×</button>
                  <span className={`font-sans ${s.pill}`} style={{ color: STATUS_COLOR[unit.status], background: `color-mix(in srgb, ${STATUS_COLOR[unit.status]} 14%, #fff)` }}>
                    {STATUS_LABEL[unit.status][lang]}
                  </span>
                  <p className={`font-serif ${s.panelTitle}`}>
                    {unit.beds === 4 ? tt('Penthouse', 'Penthouse') : tt('Appartement', 'Apartment')} {unit.id}
                  </p>
                  <dl className={`font-sans ${s.specs}`}>
                    <div><dt>{tt('Chambres', 'Bedrooms')}</dt><dd>{unit.beds}</dd></div>
                    <div><dt>{tt('Surface', 'Area')}</dt><dd>{unit.area} m²</dd></div>
                    <div><dt>{tt('Terrasse', 'Terrace')}</dt><dd>{unit.terrace} m²</dd></div>
                    <div><dt>{tt('Étage', 'Floor')}</dt><dd>{unit.floor}</dd></div>
                    <div className={s.wide}><dt>{tt('Vue', 'View')}</dt><dd>{unit.panoramic ? tt('Mer, panoramique', 'Sea, panoramic') : tt('Mer', 'Sea')}</dd></div>
                  </dl>
                  <p className={`font-serif ${s.price}`}>{unit.status === 'sold' ? tt('Vendu', 'Sold') : formatPrice(unit.price, lang)}</p>
                  <div className={s.actions}>
                    <button type="button" className={`font-sans ${s.btn}`} onClick={() => openView(unit)}>
                      {tt('Voir la vue', 'See the view')}
                    </button>
                    {unit.status === 'sold' ? (
                      <button type="button" className={`font-sans ${s.btn} ${s.btnPrimary}`} onClick={() => { setFilter(unit.beds); setSelected(null) }}>
                        {tt('Lots similaires', 'Similar units')}
                      </button>
                    ) : (
                      <button type="button" className={`font-sans ${s.btn} ${s.btnPrimary}`} onClick={() => say(tt(`Demande de visite pour ${unit.id} envoyée à l’équipe de vente.`, `Viewing request for ${unit.id} sent to the sales team.`))}>
                        {tt('Demander une visite', 'Request a viewing')}
                      </button>
                    )}
                  </div>
                </div>
              )}

              {toast && <p className={`font-sans ${s.toast}`} role="status">✓ {toast}</p>}
            </>
          )}
        </div>
      </div>
      <figcaption className={`font-sans ${s.cap}`}>
        <span className={s.capDot} aria-hidden="true" />
        {caption}
      </figcaption>
    </figure>
  )
}

/* ─────────────────────────── La scène three.js ─────────────────────────── */

type Ctx = {
  onPick: (id: string | null) => void
  onHover: (id: string | null) => void
  onTouch: () => void
  apiRef: React.MutableRefObject<Api | null>
}

function buildScene(THREE: typeof import('three'), OrbitControls: typeof import('three/examples/jsm/controls/OrbitControls.js').OrbitControls, stage: HTMLDivElement, ctx: Ctx) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setClearColor(0x000000, 0)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1
  const canvas = renderer.domElement
  canvas.className = s.canvas
  stage.prepend(canvas)

  const scene = new THREE.Scene()
  scene.fog = new THREE.Fog('#e6e6e2', 160, 620)
  const camera = new THREE.PerspectiveCamera(36, 1, 0.5, 1200)

  /* La molette fait défiler la page : seul Ctrl/Cmd + molette zoome. Ce
     gestionnaire passe avant celui des contrôles (enregistré avant eux). */
  const onWheel = (e: WheelEvent) => {
    if (!e.ctrlKey && !e.metaKey) e.stopImmediatePropagation()
  }
  canvas.addEventListener('wheel', onWheel, { capture: true })

  const controls = new OrbitControls(camera, canvas)
  controls.enableDamping = true
  controls.dampingFactor = 0.08
  controls.enablePan = false
  controls.minDistance = 28
  controls.maxDistance = 190
  controls.minPolarAngle = 0.32
  controls.maxPolarAngle = 1.36
  controls.autoRotate = true
  controls.autoRotateSpeed = 0.55
  /* Téléphone : un doigt fait défiler la page, deux doigts tournent et zooment. */
  if (window.matchMedia('(pointer: coarse)').matches) {
    controls.touches.ONE = -1 as unknown as T.TOUCH
    controls.touches.TWO = THREE.TOUCH.DOLLY_ROTATE
  }
  canvas.style.touchAction = 'pan-y'
  controls.addEventListener('start', () => {
    controls.autoRotate = false
    ctx.onTouch()
  })

  const narrow = () => stage.clientWidth / Math.max(stage.clientHeight, 1) < 0.95
  const overview = () => {
    const k = narrow() ? 1.85 : 1
    return {
      pos: new THREE.Vector3(OVERVIEW.pos[0] * k, OVERVIEW.pos[1] * k, OVERVIEW.pos[2] * k),
      target: new THREE.Vector3(...OVERVIEW.target),
    }
  }
  const o = overview()
  camera.position.copy(o.pos)
  controls.target.copy(o.target)

  /* Lumières */
  const hemi = new THREE.HemisphereLight('#d6e6f2', '#d9ccb4', 1.15)
  scene.add(hemi)
  const sun = new THREE.DirectionalLight('#fff0d4', 2.4)
  sun.castShadow = true
  sun.shadow.mapSize.set(window.innerWidth > 900 ? 2048 : 1024, window.innerWidth > 900 ? 2048 : 1024)
  const sc = sun.shadow.camera
  sc.left = -75
  sc.right = 75
  sc.top = 75
  sc.bottom = -75
  sc.near = 1
  sc.far = 320
  sun.shadow.bias = -0.0004
  sun.shadow.normalBias = 0.04
  scene.add(sun)
  scene.add(sun.target)

  const mat = (color: string, extra: Partial<T.MeshStandardMaterialParameters> = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0, ...extra })
  const box = (w: number, h: number, d: number, m: T.Material, cast = true) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m)
    mesh.castShadow = cast
    mesh.receiveShadow = true
    return mesh
  }

  /* Le terrain, la mer, les montagnes */
  const land = new THREE.Mesh(new THREE.PlaneGeometry(900, 492), mat('#e8e0d0'))
  land.rotation.x = -Math.PI / 2
  land.position.set(0, 0, -224)
  land.receiveShadow = true
  scene.add(land)
  const promenade = new THREE.Mesh(new THREE.PlaneGeometry(900, 10), mat('#d8cdb8'))
  promenade.rotation.x = -Math.PI / 2
  promenade.position.set(0, 0.02, 17)
  promenade.receiveShadow = true
  scene.add(promenade)
  const quay = box(900, 1.4, 1.2, mat('#cfc4ae'), false)
  quay.position.set(0, -0.3, 22.4)
  scene.add(quay)
  const seaMat = mat('#6f9fba', { roughness: 0.25, metalness: 0.15 })
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(900, 520), seaMat)
  sea.rotation.x = -Math.PI / 2
  sea.position.set(0, -0.9, 280)
  sea.receiveShadow = true
  scene.add(sea)
  const pool = box(18, 0.3, 5.5, mat('#79c3d6', { roughness: 0.15, metalness: 0.1 }), false)
  pool.position.set(0, 0.16, 11)
  scene.add(pool)
  const deck = box(24, 0.12, 9, mat('#e9dfcb'), false)
  deck.position.set(0, 0.06, 11)
  scene.add(deck)

  /* Les montagnes de la baie : deux crêtes en couronne, dans la brume. Hautes
     derrière la résidence, basses du côté de la mer, justes sous tous les angles. */
  const ridge = (radius: number, peak: number, seed: number, color: string) => {
    const geo = new THREE.CylinderGeometry(radius, radius, 1, 180, 1, true)
    const pos = geo.attributes.position
    for (let i = 0; i < pos.count; i++) {
      if (pos.getY(i) <= 0) {
        pos.setY(i, -3)
        continue
      }
      const a = Math.atan2(pos.getX(i), pos.getZ(i))
      const back = (1 - Math.cos(a)) / 2
      const n = 0.5 + 0.5 * (0.5 * Math.sin(3 * a + seed) + 0.3 * Math.sin(7 * a + seed * 2) + 0.2 * Math.sin(15 * a + seed * 3))
      pos.setY(i, peak * (0.18 + 0.82 * back) * (0.55 + 0.6 * n))
    }
    geo.computeVertexNormals()
    const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color, side: THREE.DoubleSide }))
    m.position.set(0, 0, -40)
    scene.add(m)
    return m.material as T.MeshLambertMaterial
  }
  const ridgeNear = ridge(330, 70, 1.3, '#82937f')
  const ridgeFar = ridge(410, 110, 2.7, '#a3b2b0')

  const leafMat = mat('#6d8a58')
  const oliveMat = mat('#8a9b6a')
  const trunkMat = mat('#8a7560')
  const tree = (x: number, z: number, kind: number) => {
    const g = new THREE.Group()
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 2.2, 6), trunkMat)
    trunk.position.y = 1.1
    trunk.castShadow = true
    g.add(trunk)
    const top = kind ? new THREE.Mesh(new THREE.SphereGeometry(1.9, 8, 6), oliveMat) : new THREE.Mesh(new THREE.ConeGeometry(1.4, 6, 7), leafMat)
    top.position.y = kind ? 3.2 : 4.6
    top.castShadow = true
    g.add(top)
    g.position.set(x, 0, z)
    scene.add(g)
  }
  ;[-44, -36, -14, -7, 7, 14, 36, 44].forEach((x, i) => tree(x, 17 + (i % 2), i % 2))
  ;[-48, -40, 40, 48, -12, 12].forEach((x, i) => tree(x, -22 - (i % 3) * 4, 0))

  /* Les bâtiments et les appartements */
  type Item = { unit: Unit; body: T.Mesh; bodyMat: T.MeshStandardMaterial; glass: T.Mesh; glassMat: T.MeshStandardMaterial; group: T.Group; front: number; lit: boolean }
  const items = new Map<string, Item>()
  const pickables: T.Mesh[] = []
  const slabMat = mat('#f4f0e8')
  const podiumMat = mat('#e6dfd1')
  const railMat = new THREE.MeshStandardMaterial({ color: '#cfe0e8', roughness: 0.1, metalness: 0.2, transparent: true, opacity: 0.35 })
  const finMat = mat('#fbf9f4')

  BUILDINGS.forEach((b) => {
    const group = new THREE.Group()
    group.position.set(b.x, 0, b.z)
    group.rotation.y = b.rot
    scene.add(group)
    const W = b.perFloor * UNIT_W
    const podium = box(W + 2, PODIUM_H, DEPTH + 1, podiumMat)
    podium.position.set(0, PODIUM_H / 2, 0)
    group.add(podium)

    for (let f = 1; f <= b.floors; f++) {
      const setback = (f - 1) * STEP_BACK
      const d = DEPTH - setback
      const y0 = PODIUM_H + (f - 1) * UNIT_H
      const front = DEPTH / 2 - setback
      const slab = box(W + 0.8, 0.3, d + STEP_BACK + 0.2, slabMat)
      slab.position.set(0, y0 + 0.15, -setback / 2 + STEP_BACK / 2)
      group.add(slab)

      for (let i = 0; i < b.perFloor; i++) {
        const u = UNITS.find((x) => x.building === b.key && x.floor === f && x.index === i)
        if (!u) continue
        const x = -W / 2 + UNIT_W * (i + 0.5)
        const h = UNIT_H - 0.3
        const bodyMat = mat('#f3efe6')
        const body = box(UNIT_W - 0.3, h, d - 0.5, bodyMat)
        body.position.set(x, y0 + 0.3 + h / 2, -setback / 2 - 0.25)
        body.userData.id = u.id
        group.add(body)
        pickables.push(body)

        const glassMat = new THREE.MeshStandardMaterial({ color: '#3f5664', roughness: 0.12, metalness: 0.45, transparent: true, opacity: 0.82, emissive: '#ffc983', emissiveIntensity: 0 })
        const glass = box(UNIT_W - 1.4, h - 0.55, 0.08, glassMat, false)
        glass.position.set(x, y0 + 0.3 + h / 2 - 0.1, front - 0.47)
        glass.userData.id = u.id
        group.add(glass)
        pickables.push(glass)

        const rail = box(UNIT_W - 0.5, 1.05, 0.06, railMat, false)
        rail.position.set(x, y0 + 0.3 + 0.52, front + STEP_BACK - 0.05)
        group.add(rail)

        items.set(u.id, { unit: u, body, bodyMat, glass, glassMat, group, front, lit: (u.status !== 'available' || i % 2 === 0) && (f + i) % 3 !== 0 })
      }
      for (let i = 0; i <= b.perFloor; i++) {
        const fin = box(0.32, UNIT_H - 0.3, 1.1, finMat)
        fin.position.set(-W / 2 + UNIT_W * i, y0 + 0.3 + (UNIT_H - 0.3) / 2, front - 0.5)
        group.add(fin)
      }
    }
    const topSetback = (b.floors - 1) * STEP_BACK
    const roof = box(W + 0.8, 0.4, DEPTH - topSetback + 0.4, slabMat)
    roof.position.set(0, PODIUM_H + b.floors * UNIT_H + 0.2, -topSetback / 2)
    group.add(roof)

    /* La lettre du bâtiment */
    const c = document.createElement('canvas')
    c.width = c.height = 128
    const g2 = c.getContext('2d')
    if (g2) {
      g2.fillStyle = 'rgba(31,29,27,0.82)'
      g2.beginPath()
      g2.arc(64, 64, 58, 0, Math.PI * 2)
      g2.fill()
      g2.fillStyle = '#fff'
      g2.font = '600 64px -apple-system, Helvetica, Arial, sans-serif'
      g2.textAlign = 'center'
      g2.textBaseline = 'middle'
      g2.fillText(b.key, 64, 68)
    }
    const tex = new THREE.CanvasTexture(c)
    tex.colorSpace = THREE.SRGBColorSpace
    const label = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false }))
    label.scale.set(3.4, 3.4, 1)
    label.position.set(0, PODIUM_H + b.floors * UNIT_H + 4, -topSetback / 2)
    group.add(label)
  })

  /* Le choix et le survol */
  const ray = new THREE.Raycaster()
  const ndc = new THREE.Vector2()
  const hit = (e: PointerEvent): string | null => {
    const r = canvas.getBoundingClientRect()
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
    ray.setFromCamera(ndc, camera)
    const h = ray.intersectObjects(pickables, false)[0]
    return h ? (h.object.userData.id as string) : null
  }
  let down: { x: number; y: number } | null = null
  let fading: Set<string> = new Set()
  const onDown = (e: PointerEvent) => {
    down = { x: e.clientX, y: e.clientY }
  }
  const onUp = (e: PointerEvent) => {
    if (!down) return
    const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y)
    down = null
    if (moved > 7) return
    const id = hit(e)
    if (id && fading.has(id)) return
    controls.autoRotate = false
    ctx.onTouch()
    ctx.onPick(id)
  }
  let lastHover: string | null = null
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || down) return
    const id = hit(e)
    const usable = id && !fading.has(id) ? id : null
    canvas.style.cursor = usable ? 'pointer' : 'grab'
    if (usable !== lastHover) {
      lastHover = usable
      ctx.onHover(usable)
    }
  }
  canvas.addEventListener('pointerdown', onDown)
  canvas.addEventListener('pointerup', onUp)
  canvas.addEventListener('pointermove', onMove)
  canvas.addEventListener('pointerleave', () => {
    if (lastHover) {
      lastHover = null
      ctx.onHover(null)
    }
  })

  /* Les déplacements de caméra */
  let tween: { p0: T.Vector3; p1: T.Vector3; t0: T.Vector3; t1: T.Vector3; start: number; dur: number } | null = null
  const fly = (pos: T.Vector3, target: T.Vector3, dur = 1300) => {
    tween = { p0: camera.position.clone(), p1: pos, t0: controls.target.clone(), t1: target, start: performance.now(), dur }
  }
  const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)

  let glowLevel = 0
  const api: Api = {
    style(filter, selected, hover) {
      fading = new Set()
      items.forEach((it, id) => {
        const u = it.unit
        const match = filter === 'all' || (filter === 'available' ? u.status === 'available' : u.beds === filter)
        const base = new THREE.Color('#f3efe6')
        const statusColor = new THREE.Color(STATUS_COLOR[u.status])
        if (id === selected) {
          it.bodyMat.color.set('#6f6fe6')
          it.bodyMat.emissive.set('#3b3bb8')
          it.bodyMat.emissiveIntensity = 0.35
        } else {
          const tint = filter === 'all' ? (u.status === 'sold' ? 0 : 0.55) : u.status === 'sold' ? 0.25 : 0.85
          it.bodyMat.color.copy(base.lerp(statusColor, match ? tint : 0))
          it.bodyMat.emissive.set('#ffffff')
          it.bodyMat.emissiveIntensity = id === hover ? 0.18 : 0
        }
        /* Le statut se lit aussi sur la vitre, la face qu'on voit le plus. */
        const glassBase = new THREE.Color('#3f5664')
        if (id === selected) it.glassMat.color.set('#4b4bd0')
        else it.glassMat.color.copy(glassBase.lerp(statusColor, match && u.status !== 'sold' ? 0.62 : 0))
        const faded = !match && id !== selected
        if (faded) fading.add(id)
        it.bodyMat.transparent = faded
        it.bodyMat.opacity = faded ? 0.1 : 1
        it.bodyMat.depthWrite = !faded
        it.glassMat.opacity = faded ? 0.05 : 0.86
        it.glassMat.emissiveIntensity = faded ? 0 : it.lit ? glowLevel : 0
        it.body.castShadow = !faded
        it.bodyMat.needsUpdate = true
      })
    },
    time(t) {
      const k = SKY[t]
      sun.position.set(...k.sun)
      sun.color.set(k.sunColor)
      sun.intensity = k.sunI
      hemi.color.set(k.hemiSky)
      hemi.groundColor.set(k.hemiGround)
      hemi.intensity = k.hemiI
      ;(scene.fog as T.Fog).color.set(k.fog)
      seaMat.color.set(k.sea)
      seaMat.emissive.set(k.sea)
      seaMat.emissiveIntensity = 0.28
      glowLevel = k.glow
      ridgeNear.color.set(t === 'sunset' ? '#a4786d' : '#82937f')
      ridgeFar.color.set(t === 'sunset' ? '#c79a8a' : '#a3b2b0')
      items.forEach((it, id) => {
        it.glassMat.emissiveIntensity = fading.has(id) ? 0 : it.lit ? glowLevel : 0
      })
    },
    view(id) {
      if (!id) {
        const ov = overview()
        controls.enabled = true
        fly(ov.pos, ov.target)
        return
      }
      const it = items.get(id)
      if (!it) return
      controls.enabled = false
      controls.autoRotate = false
      const p = new THREE.Vector3()
      it.body.getWorldPosition(p)
      const rot = BUILDINGS.find((b) => b.key === it.unit.building)?.rot ?? 0
      const normal = new THREE.Vector3(Math.sin(rot), 0, Math.cos(rot))
      const halfDepth = (DEPTH - (it.unit.floor - 1) * STEP_BACK) / 2
      const pos = p.clone().add(normal.clone().multiplyScalar(halfDepth + STEP_BACK * 0.4)).add(new THREE.Vector3(0, 1.2, 0))
      const target = p.clone().add(normal.clone().multiplyScalar(120)).add(new THREE.Vector3(0, -1, 0))
      fly(pos, target, 1600)
    },
    orbit(deg) {
      controls.autoRotate = false
      const off = camera.position.clone().sub(controls.target)
      off.applyAxisAngle(new THREE.Vector3(0, 1, 0), (deg * Math.PI) / 180)
      fly(controls.target.clone().add(off), controls.target.clone(), 700)
    },
    zoom(factor) {
      controls.autoRotate = false
      const off = camera.position.clone().sub(controls.target)
      const len = Math.min(controls.maxDistance, Math.max(controls.minDistance, off.length() * factor))
      fly(controls.target.clone().add(off.setLength(len)), controls.target.clone(), 500)
    },
    reset() {
      const ov = overview()
      controls.enabled = true
      fly(ov.pos, ov.target, 1000)
    },
  }
  ctx.apiRef.current = api

  /* Taille, visibilité, boucle de rendu */
  const resize = () => {
    const w = stage.clientWidth
    const h = stage.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }
  resize()
  const ro = new ResizeObserver(resize)
  ro.observe(stage)

  let visible = true
  let raf = 0
  const loop = () => {
    raf = requestAnimationFrame(loop)
    if (!visible) return
    if (tween) {
      const k = Math.min(1, (performance.now() - tween.start) / tween.dur)
      const e = ease(k)
      camera.position.lerpVectors(tween.p0, tween.p1, e)
      controls.target.lerpVectors(tween.t0, tween.t1, e)
      if (!controls.enabled) camera.lookAt(controls.target)
      if (k >= 1) tween = null
    }
    if (controls.enabled) controls.update()
    renderer.render(scene, camera)
  }
  loop()
  const vis = new IntersectionObserver((entries) => {
    visible = entries.some((e) => e.isIntersecting)
  })
  vis.observe(stage)

  return () => {
    cancelAnimationFrame(raf)
    vis.disconnect()
    ro.disconnect()
    controls.dispose()
    canvas.removeEventListener('wheel', onWheel, { capture: true })
    canvas.removeEventListener('pointerdown', onDown)
    canvas.removeEventListener('pointerup', onUp)
    canvas.removeEventListener('pointermove', onMove)
    scene.traverse((obj) => {
      const m = obj as T.Mesh
      m.geometry?.dispose()
      const material = m.material as T.Material | T.Material[] | undefined
      if (Array.isArray(material)) material.forEach((x) => x.dispose())
      else material?.dispose()
    })
    renderer.dispose()
    canvas.remove()
    ctx.apiRef.current = null
  }
}
