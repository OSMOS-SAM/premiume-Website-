import { Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, ContactShadows, Bounds, useBounds, useGLTF } from '@react-three/drei'
import { motion, useInView, useReducedMotion } from 'motion/react'
import * as THREE from 'three'

/* ============================================================
   EVI-Smart — Product3D (#produit, Ombre stage)
   Interactive composable borne: auto-rotate + drag, vue éclatée
   (support ↕ borne), variantes Murale / Sur pied.
   Everything is normalized + measured at runtime so it works
   regardless of the SketchUp source scale/orientation.
   ============================================================ */

const MODEL_URL = '/models/borne-full.glb'

// The glb is modelled upside-down (support on top, head at bottom), so
// flip 180° around X to stand it upright. Single knob if it ever changes.
const MODEL_ROTATION: [number, number, number] = [Math.PI, 0, 0]
const TARGET_SIZE = 4 // normalized max dimension in world units

const ZERO = new THREE.Vector3()

type Variant = 'murale' | 'pied'

/** Loads the glb once and splits meshes into support vs borne groups
 *  (preserving world transforms via attach) so the head can be
 *  exploded away from the pedestal. */
function useBorneModel() {
  const { scene: original } = useGLTF(MODEL_URL)

  return useMemo(() => {
    const scene = original.clone(true)

    const borneGroup = new THREE.Group()
    borneGroup.name = 'borneGroup'
    const supportGroup = new THREE.Group()
    supportGroup.name = 'supportGroup'

    const meshes: THREE.Mesh[] = []
    scene.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) {
        const m = o as THREE.Mesh
        m.castShadow = true
        m.receiveShadow = true
        meshes.push(m)
      }
    })

    scene.add(borneGroup, supportGroup)
    meshes.forEach((m) => {
      const n = m.name.toLowerCase()
      // borne head = the "born" shell + its G-Object internals;
      // everything else (iSmart column, loose base) = support.
      if (n.includes('born') || n.includes('g-object')) borneGroup.attach(m)
      else supportGroup.attach(m)
    })

    const size = new THREE.Box3().setFromObject(scene).getSize(new THREE.Vector3())
    const maxDim = Math.max(size.x, size.y, size.z) || 1

    return {
      scene,
      borneGroup,
      supportGroup,
      localHeight: size.y,
      scale: TARGET_SIZE / maxDim,
    }
  }, [original])
}

function Borne({
  exploded,
  variant,
  onGround,
}: {
  exploded: boolean
  variant: Variant
  onGround: (y: number) => void
}) {
  const model = useBorneModel()
  const ref = useRef<THREE.Group>(null)
  const explodeVec = useRef(new THREE.Vector3())

  // Re-center on the *visible* content (so Murale = head alone centers too),
  // report the ground plane, and compute the explode vector — all in one pass.
  useLayoutEffect(() => {
    const g = ref.current
    if (!g) return

    model.supportGroup.visible = variant !== 'murale'

    g.position.set(0, 0, 0)
    g.updateWorldMatrix(true, true)
    const target = variant === 'murale' ? model.borneGroup : model.scene
    const c = new THREE.Box3().setFromObject(target).getCenter(new THREE.Vector3())
    g.position.set(-c.x, -c.y, -c.z)
    g.updateWorldMatrix(true, true)
    onGround(new THREE.Box3().setFromObject(target).min.y)

    // explode head straight up (world +Y), away from the support, expressed
    // in the borne group’s local space so it survives MODEL_ROTATION.
    const bC = new THREE.Box3().setFromObject(model.borneGroup).getCenter(new THREE.Vector3())
    const sC = new THREE.Box3().setFromObject(model.supportGroup).getCenter(new THREE.Vector3())
    const sign = Math.sign(bC.y - sC.y) || 1
    const q = new THREE.Quaternion()
    model.borneGroup.getWorldQuaternion(q)
    const localDir = new THREE.Vector3(0, sign, 0).applyQuaternion(q.invert()).normalize()
    explodeVec.current.copy(localDir).multiplyScalar(model.localHeight * 0.55)
  }, [model, variant, onGround])

  useFrame(() => {
    model.borneGroup.position.lerp(exploded ? explodeVec.current : ZERO, 0.1)
  })

  return (
    <group ref={ref} scale={model.scale} rotation={MODEL_ROTATION}>
      <primitive object={model.scene} />
    </group>
  )
}

/** Refits the camera to the content whenever the variant changes. */
function Refit({ trigger }: { trigger: unknown }) {
  const bounds = useBounds()
  useEffect(() => {
    bounds.refresh().clip().fit()
  }, [bounds, trigger])
  return null
}

function Scene({ exploded, variant }: { exploded: boolean; variant: Variant }) {
  const [groundY, setGroundY] = useState(-2)
  const reduce = useReducedMotion()

  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[6, 9, 5]} intensity={2.4} castShadow shadow-mapSize={[1024, 1024]} />
      <directionalLight position={[-6, 4, -4]} intensity={0.5} color="#15b8ac" />
      <spotLight position={[0, 10, 2]} angle={0.5} penumbra={1} intensity={1.2} color="#b4e04a" />

      <Bounds fit clip margin={1.2}>
        <Refit trigger={variant} />
        <Borne exploded={exploded} variant={variant} onGround={setGroundY} />
      </Bounds>

      <ContactShadows position={[0, groundY, 0]} opacity={0.5} scale={12} blur={2.6} far={8} resolution={1024} color="#000000" />

      <OrbitControls
        makeDefault
        autoRotate={!reduce}
        autoRotateSpeed={0.7}
        enablePan={false}
        enableZoom={false}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI / 1.9}
      />
    </>
  )
}

const SPECS = [
  { k: 'Puissance', v: '7,4 – 22 kW' },
  { k: 'Connectivité', v: 'RFID · Modbus RS485' },
  { k: 'Connecteur', v: 'T2 · Combo · CHAdeMO' },
  { k: 'Protection', v: 'IP54 · IK10' },
]

export default function Product3D() {
  const sectionRef = useRef<HTMLElement>(null)
  const inView = useInView(sectionRef, { margin: '200px' })
  const [mounted, setMounted] = useState(false)
  const [exploded, setExploded] = useState(false)
  const [variant, setVariant] = useState<Variant>('pied')

  // lazy-mount the heavy Canvas only once the section is near the viewport
  useEffect(() => {
    if (inView) setMounted(true)
  }, [inView])

  return (
    <section
      ref={sectionRef}
      id="produit"
      data-theme="dark"
      className="relative min-h-screen overflow-hidden bg-ink py-24 text-white"
    >
      {/* teal stage glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(154,202,60,0.12), transparent 62%)' }}
      />

      <div className="relative z-10 mx-auto max-w-2xl px-6 text-center">
        <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-white/60">
          Une borne, trois façons
        </p>
        <h2 className="font-serif text-4xl sm:text-5xl">
          Le produit, <span className="italic text-lime">en trois dimensions</span>.
        </h2>
        <p className="mx-auto mt-5 max-w-md text-sm text-white/65">
          Faites pivoter la borne et séparez-la de son support pour découvrir chaque détail.
        </p>
      </div>

      {/* 3D stage */}
      <div className="relative z-10 mt-6 h-[60vh] min-h-[420px] w-full">
        {mounted ? (
          <Canvas
            shadows
            dpr={[1, 2]}
            camera={{ position: [5, 3, 7], fov: 40 }}
            gl={{ antialias: true, alpha: true }}
          >
            <Suspense fallback={null}>
              <Scene exploded={exploded} variant={variant} />
            </Suspense>
          </Canvas>
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-white/60">
            Chargement du modèle 3D…
          </div>
        )}

        {/* drag hint */}
        <p className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 text-[11px] uppercase tracking-[0.15em] text-white/55">
          Glisser pour faire pivoter
        </p>
      </div>

      {/* controls */}
      <div className="relative z-10 mx-auto mt-4 flex max-w-3xl flex-col items-center gap-5 px-6">
        {/* variant tabs */}
        <div className="glass-pill flex gap-1 p-1 text-sm">
          {([
            ['pied', 'Sur pied'],
            ['murale', 'Murale'],
          ] as [Variant, string][]).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setVariant(id)}
              className={`rounded-full px-5 py-2 transition-colors ${
                variant === id ? 'bg-lime text-ink' : 'text-white/70 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* explode toggle */}
        <button
          onClick={() => setExploded((e) => !e)}
          className="rounded-full border border-white/20 px-6 py-2.5 text-sm font-medium text-white/90 transition-colors hover:border-white/50 hover:bg-white/5"
        >
          {exploded ? 'Assembler la borne' : 'Vue éclatée'}
        </button>

        {/* spec chips */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-4 grid w-full max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {SPECS.map((s) => (
            <div key={s.k} className="liquid-glass rounded-2xl px-4 py-3 text-left">
              <div className="text-[10px] uppercase tracking-[0.15em] text-white/60">{s.k}</div>
              <div className="mt-1 text-sm font-medium text-white">{s.v}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

useGLTF.preload(MODEL_URL)
