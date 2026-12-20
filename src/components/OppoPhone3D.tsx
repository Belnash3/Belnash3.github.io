import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import type { Lang } from '../data/types'

interface OppoPhone3DProps {
  lang: Lang
  size?: 'compact' | 'large'
}

// Sasha's selected ColorOS 17 gradient preset ("Голубой / Сирень")
const COOLER_FROM = '#92ccf2'
const COOLER_TO = '#c698fb'

/**
 * Custom dark studio softbox environment (deep obsidian void + crisp strip lights).
 * Prevents milky gray washout caused by bright default RoomEnvironment.
 */
function buildDarkStudioEnv(pmrem: THREE.PMREMGenerator): THREE.Texture {
  const envScene = new THREE.Scene()
  envScene.background = new THREE.Color(0x060608)

  const stripMat = (hex: number, intensity: number) =>
    new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(intensity) })

  const addStrip = (
    w: number,
    h: number,
    pos: [number, number, number],
    look: [number, number, number],
    hex: number,
    intensity: number
  ) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), stripMat(hex, intensity))
    m.position.set(...pos)
    m.lookAt(...look)
    envScene.add(m)
  }

  addStrip(1.4, 8, [5.5, 1.0, 4.5], [0, 0, 0], 0xffffff, 2.2)
  addStrip(1.2, 8, [-5.5, 0.8, -4.5], [0, 0, 0], 0xf0f4ff, 2.0)
  addStrip(7, 1.0, [0, 6.0, 0.5], [0, 0, 0], 0xffffff, 1.6)
  addStrip(1.0, 6.5, [4.8, -0.5, -3.2], [0, 0, 0], 0xff6a1a, 2.5)
  addStrip(1.0, 6.0, [-4.8, 1.2, 3.0], [0, 0, 0], 0xb8d4ff, 1.1)

  const envRT = pmrem.fromScene(envScene, 0.035)
  return envRT.texture
}

export function OppoPhone3D({ lang, size = 'compact' }: OppoPhone3DProps) {
  const mountRef = useRef<HTMLDivElement>(null)
  const [facing, setFacing] = useState<'front' | 'back'>('back')
  const [loaded, setLoaded] = useState(false)
  const [webglError, setWebglError] = useState(false)

  const targetYawRef = useRef(Math.PI + 0.14)
  const targetPitchRef = useRef(0.04)
  const curYawRef = useRef(Math.PI + 0.14)
  const curPitchRef = useRef(0.04)
  const hoverYawRef = useRef(0)
  const hoverPitchRef = useRef(0)
  const draggingRef = useRef(false)
  const dragStartRef = useRef<{ x: number; y: number; yaw: number; pitch: number; moved: boolean } | null>(null)

  useEffect(() => {
    targetYawRef.current = facing === 'front' ? 0 : Math.PI + 0.14
    targetPitchRef.current = 0.03
  }, [facing])

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      setWebglError(true)
      return
    }

    const width = container.clientWidth || (size === 'large' ? 420 : 340)
    const height = container.clientHeight || (size === 'large' ? 480 : 390)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.05
    container.innerHTML = ''
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const pmrem = new THREE.PMREMGenerator(renderer)
    const envTex = buildDarkStudioEnv(pmrem)
    scene.environment = envTex

    const camera = new THREE.PerspectiveCamera(30, width / height, 0.01, 10)
    camera.position.set(0, -0.004, size === 'large' ? 0.365 : 0.382)

    const keyFront = new THREE.DirectionalLight(0xfffaf2, 1.35)
    keyFront.position.set(0.35, 0.35, 0.5)
    scene.add(keyFront)

    const keyBack = new THREE.DirectionalLight(0xeef4ff, 1.55)
    keyBack.position.set(-0.32, 0.28, -0.48)
    scene.add(keyBack)

    const rimCopper = new THREE.DirectionalLight(0xff6b22, 1.2)
    rimCopper.position.set(0.5, -0.1, -0.22)
    scene.add(rimCopper)

    const ambient = new THREE.AmbientLight(0xffffff, 0.22)
    scene.add(ambient)

    const pivot = new THREE.Group()
    scene.add(pivot)

    const uprightGroup = new THREE.Group()
    uprightGroup.rotation.x = Math.PI / 2
    pivot.add(uprightGroup)

    let fanBlades: THREE.Object3D | null = null
    let turboRingMat: THREE.MeshStandardMaterial | null = null
    let turboLight: THREE.PointLight | null = null

    const cFrom = new THREE.Color(COOLER_FROM)
    const cTo = new THREE.Color(COOLER_TO)
    const cLive = new THREE.Color()

    const loader = new GLTFLoader()
    loader.load(
      './models/oppo-k13-turbo-pro.glb',
      (gltf) => {
        const model = gltf.scene
        const box = new THREE.Box3().setFromObject(model)
        const center = box.getCenter(new THREE.Vector3())
        model.position.sub(center)

        model.traverse((obj) => {
          if (obj.name === 'Turbo_Fan_Blades') {
            fanBlades = obj
          }
          if ((obj as THREE.Mesh).isMesh) {
            const mesh = obj as THREE.Mesh
            const mat = mesh.material as THREE.MeshStandardMaterial | undefined

            if (mesh.name === 'Turbo_Glow_Ring' && mat) {
              turboRingMat = mat
              turboLight = new THREE.PointLight(0x92ccf2, 0.036, 0.11)
              turboLight.position.set(0.019, 0.047, -0.022)
              pivot.add(turboLight)
            }

            if (mesh.name === 'Front_AMOLED_Screen' && mat && mat.map) {
              mat.map.colorSpace = THREE.SRGBColorSpace
              mat.map.anisotropy = 8
              mesh.material = new THREE.MeshBasicMaterial({
                map: mat.map,
                toneMapped: false,
              })
              return
            }

            if (mesh.name === 'Back_Graphite_Panel' && mat) {
              mat.roughness = 0.62
              mat.metalness = 0.14
              mat.envMapIntensity = 0.32
              if (mat.map) {
                mat.map.colorSpace = THREE.SRGBColorSpace
                mat.map.anisotropy = 8
              }
            }

            if (mesh.name === 'Frame_Aluminum' && mat) {
              mat.color.setHex(0x2d3038)
              mat.metalness = 0.94
              mat.roughness = 0.24
              mat.envMapIntensity = 1.15
            }

            if (mesh.name === 'Camera_Island_Body' && mat) {
              mat.color.setHex(0x16181e)
              mat.metalness = 0.88
              mat.roughness = 0.20
              mat.envMapIntensity = 1.0
            }

            if (mat && mat.name === 'Mat_Lens_Sapphire') {
              mat.transparent = true
              mat.opacity = 0.22
              mat.roughness = 0.03
              mat.envMapIntensity = 1.4
              mat.depthWrite = false
            }
          }
        })

        uprightGroup.add(model)
        setLoaded(true)
      },
      undefined,
      () => setWebglError(true)
    )

    const dom = renderer.domElement
    dom.style.cursor = 'grab'
    dom.style.touchAction = 'none'

    const onDown = (e: PointerEvent) => {
      draggingRef.current = true
      dom.style.cursor = 'grabbing'
      dragStartRef.current = {
        x: e.clientX,
        y: e.clientY,
        yaw: targetYawRef.current,
        pitch: targetPitchRef.current,
        moved: false,
      }
      dom.setPointerCapture(e.pointerId)
    }

    const onMove = (e: PointerEvent) => {
      const rect = dom.getBoundingClientRect()
      if (dragStartRef.current && draggingRef.current) {
        const dx = e.clientX - dragStartRef.current.x
        const dy = e.clientY - dragStartRef.current.y
        if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
          dragStartRef.current.moved = true
        }
        if (dragStartRef.current.moved) {
          targetYawRef.current = dragStartRef.current.yaw + dx * 0.011
          targetPitchRef.current = Math.max(-0.9, Math.min(0.9, dragStartRef.current.pitch + dy * 0.008))
        }
        return
      }
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
      hoverYawRef.current = nx * 0.22
      hoverPitchRef.current = ny * 0.14
    }

    const onUp = () => {
      const wasClick = dragStartRef.current && !dragStartRef.current.moved
      draggingRef.current = false
      dragStartRef.current = null
      dom.style.cursor = 'grab'
      if (wasClick) {
        setFacing((prev) => (prev === 'front' ? 'back' : 'front'))
      }
    }

    const onLeave = () => {
      hoverYawRef.current = 0
      hoverPitchRef.current = 0
    }

    dom.addEventListener('pointerdown', onDown)
    dom.addEventListener('pointermove', onMove)
    dom.addEventListener('pointerup', onUp)
    dom.addEventListener('pointercancel', onUp)
    dom.addEventListener('pointerleave', onLeave)

    const ro = new ResizeObserver(() => {
      const nw = container.clientWidth
      const nh = container.clientHeight
      if (nw > 0 && nh > 0) {
        camera.aspect = nw / nh
        camera.updateProjectionMatrix()
        renderer.setSize(nw, nh)
      }
    })
    ro.observe(container)

    let rafId = 0
    const clock = new THREE.Clock()

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const dt = Math.min(clock.getDelta(), 0.05)
      const t = clock.elapsedTime

      const desiredYaw = targetYawRef.current + (draggingRef.current ? 0 : hoverYawRef.current)
      const desiredPitch = targetPitchRef.current + (draggingRef.current ? 0 : hoverPitchRef.current)
      const lerpFactor = draggingRef.current ? 0.28 : 0.095

      curYawRef.current += (desiredYaw - curYawRef.current) * lerpFactor
      curPitchRef.current += (desiredPitch - curPitchRef.current) * lerpFactor

      pivot.rotation.y = curYawRef.current
      pivot.rotation.x = curPitchRef.current
      pivot.position.y = Math.sin(t * 1.4) * 0.0018

      if (fanBlades) {
        fanBlades.rotation.y += dt * 7.8
      }

      // Always-on ColorOS 17 flowing Sky ↔ Lilac signal light
      const mix = Math.sin(t * 2.1) * 0.5 + 0.5
      cLive.copy(cFrom).lerp(cTo, mix)

      if (turboRingMat) {
        turboRingMat.color.copy(cLive)
        turboRingMat.emissive.copy(cLive)
        turboRingMat.emissiveIntensity = 3.2 + Math.sin(t * 3.2) * 0.65
      }
      if (turboLight) {
        turboLight.color.copy(cLive)
        turboLight.intensity = 0.036
      }

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
      dom.removeEventListener('pointerdown', onDown)
      dom.removeEventListener('pointermove', onMove)
      dom.removeEventListener('pointerup', onUp)
      dom.removeEventListener('pointercancel', onUp)
      dom.removeEventListener('pointerleave', onLeave)
      envTex.dispose()
      pmrem.dispose()
      renderer.dispose()
    }
  }, [size])

  const boxHeight = size === 'large' ? 'h-[490px]' : 'h-[420px] sm:h-[460px]'
  const haloBg = `radial-gradient(circle at 50% 44%, ${COOLER_FROM}24 0%, transparent 52%), radial-gradient(circle at 38% 66%, ${COOLER_TO}1f 0%, transparent 48%)`

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={
        lang === 'ru'
          ? '3D-модель Oppo K13 Turbo Pro — Enter или клик, чтобы перевернуть'
          : 'Oppo K13 Turbo Pro 3D model — press Enter or click to flip'
      }
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          setFacing((prev) => (prev === 'front' ? 'back' : 'front'))
        }
      }}
      className={`relative w-full ${boxHeight} overflow-hidden rounded-2xl border border-[var(--border)] bg-[#07070a]`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: haloBg }}
      />

      {webglError ? (
        <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
          <img
            src="./devices/phone.webp"
            alt="Oppo K13 Turbo Pro"
            decoding="async"
            className="h-64 w-auto object-contain"
          />
          <span className="font-mono text-[11px] text-muted">
            {lang === 'ru' ? 'WebGL недоступен — показан рендер.' : 'WebGL unavailable — showing cutout.'}
          </span>
        </div>
      ) : (
        <div ref={mountRef} className="relative z-0 h-full w-full" />
      )}

      {!loaded && !webglError && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="rounded-full border border-[var(--border)] bg-[#0d0d12] px-3 py-1 font-mono text-[11px] text-muted">
            {lang === 'ru' ? 'Загружаю 3D-модель…' : 'Loading 3D model…'}
          </span>
        </div>
      )}

      <span className="pointer-events-none absolute bottom-3 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full border border-[var(--border)] bg-[#0d0d12]/85 px-3 py-1 font-mono text-[9.5px] text-muted">
        {lang === 'ru' ? 'Клик — перевернуть · Тяни — 360°' : 'Click to flip · Drag to orbit 360°'}
      </span>
    </div>
  )
}
