import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'motion/react'

type BeamsBackgroundProps = {
  className?: string
  intensity?: 'subtle' | 'medium' | 'strong'
}

type Beam = {
  x: number
  y: number
  width: number
  length: number
  angle: number
  speed: number
  opacity: number
  hue: number
  pulse: number
  pulseSpeed: number
}

const minimumBeams = 20
const opacityMap = { subtle: 0.5, medium: 0.82, strong: 1 }

function createBeam(width: number, height: number): Beam {
  return {
    x: Math.random() * width * 1.5 - width * 0.25,
    y: Math.random() * height * 1.5 - height * 0.25,
    width: 36 + Math.random() * 72,
    length: height * 2.5,
    angle: -40 + Math.random() * 12,
    speed: 0.24 + Math.random() * 0.46,
    opacity: 0.16 + Math.random() * 0.14,
    hue: 72 + Math.random() * 72,
    pulse: Math.random() * Math.PI * 2,
    pulseSpeed: 0.012 + Math.random() * 0.018,
  }
}

export function BeamsBackground({
  className = '',
  intensity = 'subtle',
}: BeamsBackgroundProps) {
  const reduceMotion = useReducedMotion()
  const rootRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const beamsRef = useRef<Beam[]>([])
  const animationFrameRef = useRef(0)

  useEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!root || !canvas || !context) return

    let width = 0
    let height = 0

    const updateCanvasSize = () => {
      const bounds = root.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = Math.max(bounds.width, 1)
      height = Math.max(bounds.height, 1)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      beamsRef.current = Array.from(
        { length: Math.round(minimumBeams * 1.5) },
        () => createBeam(width, height),
      )
    }

    const resetBeam = (beam: Beam, index: number, totalBeams: number) => {
      const column = index % 3
      const spacing = width / 3
      beam.y = height + 120
      beam.x =
        column * spacing + spacing / 2 + (Math.random() - 0.5) * spacing * 0.7
      beam.width = 70 + Math.random() * 110
      beam.length = height * 2.5
      beam.speed = 0.2 + Math.random() * 0.4
      beam.hue = 72 + (index * 72) / totalBeams
      beam.opacity = 0.16 + Math.random() * 0.14
    }

    const drawBeam = (beam: Beam) => {
      context.save()
      context.translate(beam.x, beam.y)
      context.rotate((beam.angle * Math.PI) / 180)
      const pulsingOpacity =
        beam.opacity *
        (0.82 + Math.sin(beam.pulse) * 0.18) *
        opacityMap[intensity]
      const gradient = context.createLinearGradient(0, 0, 0, beam.length)
      const color = (opacity: number) =>
        `hsla(${beam.hue}, 58%, 68%, ${opacity})`
      gradient.addColorStop(0, color(0))
      gradient.addColorStop(0.12, color(pulsingOpacity * 0.45))
      gradient.addColorStop(0.42, color(pulsingOpacity))
      gradient.addColorStop(0.62, color(pulsingOpacity))
      gradient.addColorStop(0.9, color(pulsingOpacity * 0.4))
      gradient.addColorStop(1, color(0))
      context.fillStyle = gradient
      context.fillRect(-beam.width / 2, 0, beam.width, beam.length)
      context.restore()
    }

    const drawFrame = (advance: boolean) => {
      context.clearRect(0, 0, width, height)
      context.filter = 'blur(32px)'
      const totalBeams = beamsRef.current.length
      beamsRef.current.forEach((beam, index) => {
        if (advance) {
          beam.y -= beam.speed
          beam.pulse += beam.pulseSpeed
          if (beam.y + beam.length < -120) resetBeam(beam, index, totalBeams)
        }
        drawBeam(beam)
      })
    }

    updateCanvasSize()
    const animate = () => {
      drawFrame(true)
      animationFrameRef.current = requestAnimationFrame(animate)
    }
    if (reduceMotion) drawFrame(false)
    else animate()

    const resizeObserver = new ResizeObserver(updateCanvasSize)
    resizeObserver.observe(root)
    return () => {
      resizeObserver.disconnect()
      cancelAnimationFrame(animationFrameRef.current)
    }
  }, [intensity, reduceMotion])

  return (
    <div
      ref={rootRef}
      className={`beams-background ${className}`.trim()}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="beams-background__canvas" />
      <motion.div
        className="beams-background__veil"
        animate={
          reduceMotion ? { opacity: 0.24 } : { opacity: [0.18, 0.3, 0.18] }
        }
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 10, ease: 'easeInOut', repeat: Infinity }
        }
      />
    </div>
  )
}
