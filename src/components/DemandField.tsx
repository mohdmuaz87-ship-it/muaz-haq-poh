import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export function DemandField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    })
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 40)
    camera.position.z = 8

    const count = 420
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 14
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8
    }
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const material = new THREE.PointsMaterial({
      color: 0x8d4526,
      size: 0.04,
      transparent: true,
      opacity: 0.55,
    })
    const points = new THREE.Points(geometry, material)
    scene.add(points)

    const pointer = { x: 0, y: 0 }
    const onMove = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth - 0.5) * 0.6
      pointer.y = (event.clientY / window.innerHeight - 0.5) * 0.4
    }
    window.addEventListener('pointermove', onMove)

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
      if (!reduce) {
        points.rotation.y += 0.0008
        camera.position.x += (pointer.x - camera.position.x) * 0.04
        camera.position.y += (-pointer.y - camera.position.y) * 0.04
      }
      renderer.render(scene, camera)
    }
    tick()

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('resize', resize)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    }
  }, [])

  return <canvas ref={canvasRef} className="demand-field" aria-hidden="true" />
}
