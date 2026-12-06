import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export function MethodField({ step }: { step: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const stepRef = useRef(step)
  stepRef.current = step

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 30)
    camera.position.set(0, 0.2, 6)

    const group = new THREE.Group()
    const rings = [0.7, 1.25, 1.85, 2.45].map((radius, index) => {
      const mesh = new THREE.Mesh(
        new THREE.TorusGeometry(radius, 0.018, 10, 90),
        new THREE.MeshBasicMaterial({
          color: index === 0 ? 0x8d4526 : 0xc46a3a,
          transparent: true,
          opacity: 0.28,
        }),
      )
      mesh.rotation.x = 1.15
      group.add(mesh)
      return mesh
    })
    scene.add(group)

    const resize = () => {
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.setSize(width, height, false)
      camera.aspect = width / Math.max(height, 1)
      camera.updateProjectionMatrix()
    }
    resize()
    window.addEventListener('resize', resize)

    let frame = 0
    const tick = () => {
      frame = window.requestAnimationFrame(tick)
      const active = Math.min(stepRef.current, rings.length - 1)
      rings.forEach((ring, index) => {
        const material = ring.material as THREE.MeshBasicMaterial
        material.opacity += ((index <= active ? 0.9 : 0.22) - material.opacity) * 0.08
        if (!reduce) ring.rotation.z += 0.003 + index * 0.001
      })
      if (!reduce) group.rotation.y += 0.004
      renderer.render(scene, camera)
    }
    tick()

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      rings.forEach((ring) => {
        ring.geometry.dispose()
        ;(ring.material as THREE.Material).dispose()
      })
      renderer.dispose()
    }
  }, [])

  return <canvas ref={canvasRef} className="method-field" aria-hidden="true" />
}
