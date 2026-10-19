'use client'

import { useEffect, useRef } from 'react'
import { Box } from '@mui/material'

// Unified specifications covering 5% to 70% of screen width:
// Mostly deep purples and blues, with fresh complementary accents (cyan, magenta, coral)
const DOT_SPECS = [
  // Massive ambient orbs (50% to 70% width) - deep purples & blues
  { sizeRatio: 0.70, hue: 275, sat: 78, light: 38, alpha: 0.36 }, // 70% width - deepest purple (max size)
  { sizeRatio: 0.62, hue: 225, sat: 82, light: 36, alpha: 0.38 }, // 62% width - deep ocean blue
  { sizeRatio: 0.54, hue: 285, sat: 76, light: 40, alpha: 0.34 }, // 54% width - royal violet
  { sizeRatio: 0.48, hue: 215, sat: 85, light: 42, alpha: 0.34 }, // 48% width - electric navy

  // Medium gradient pools (20% to 40% width) - rich blues, purples, and fresh accents
  { sizeRatio: 0.40, hue: 260, sat: 74, light: 45, alpha: 0.32 }, // 40% width - indigo
  { sizeRatio: 0.35, hue: 235, sat: 80, light: 44, alpha: 0.32 }, // 35% width - cobalt
  { sizeRatio: 0.30, hue: 180, sat: 85, light: 48, alpha: 0.28 }, // 30% width - fresh cyan accent
  { sizeRatio: 0.25, hue: 320, sat: 80, light: 50, alpha: 0.26 }, // 25% width - fresh magenta accent
  { sizeRatio: 0.22, hue: 245, sat: 75, light: 46, alpha: 0.30 }, // 22% width - blue/purple
  { sizeRatio: 0.18, hue: 280, sat: 80, light: 52, alpha: 0.30 }, // 18% width - purple accent

  // Smaller floating dots (5% to 15% width) - glowing points of light with complementary accents
  { sizeRatio: 0.15, hue: 195, sat: 90, light: 55, alpha: 0.34 }, // 15% width - electric cyan
  { sizeRatio: 0.13, hue: 335, sat: 85, light: 56, alpha: 0.32 }, // 13% width - neon orchid
  { sizeRatio: 0.11, hue: 270, sat: 85, light: 60, alpha: 0.38 }, // 11% width - luminous lavender
  { sizeRatio: 0.09, hue: 220, sat: 90, light: 62, alpha: 0.38 }, // 9% width - luminous sky blue
  { sizeRatio: 0.08, hue: 350, sat: 85, light: 60, alpha: 0.30 }, // 8% width - fresh coral accent
  { sizeRatio: 0.07, hue: 185, sat: 92, light: 65, alpha: 0.40 }, // 7% width - radiant teal/cyan
  { sizeRatio: 0.06, hue: 285, sat: 88, light: 66, alpha: 0.42 }, // 6% width - bright violet dot
  { sizeRatio: 0.05, hue: 210, sat: 95, light: 70, alpha: 0.48 }, // 5% width - brightest blue dot (min size)
  { sizeRatio: 0.05, hue: 175, sat: 95, light: 70, alpha: 0.44 }, // 5% width - brightest cyan dot (min size)
  { sizeRatio: 0.05, hue: 315, sat: 90, light: 68, alpha: 0.42 }, // 5% width - brightest magenta dot (min size)
]

export default function AmbientBackground() {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return

    let animationFrameId
    let isRunning = true

    // Internal low-res scaling for optimal 60fps performance through heavy blur
    const RESOLUTION_SCALE = 0.5

    const resize = () => {
      if (!canvas) return
      const w = container ? container.clientWidth : window.innerWidth
      const h = container ? container.clientHeight : window.innerHeight
      if (w <= 0 || h <= 0) return

      canvas.width = Math.max(100, Math.floor(w * RESOLUTION_SCALE))
      canvas.height = Math.max(100, Math.floor(h * RESOLUTION_SCALE))
    }

    resize()
    window.addEventListener('resize', resize)

    let resizeObserver
    if (typeof ResizeObserver !== 'undefined' && container) {
      resizeObserver = new ResizeObserver(resize)
      resizeObserver.observe(container)
    }

    // Build dots and orbs with sizes strictly bounded between 5% and 70% of screen width.
    // Positions are stored as relative viewport coordinates (0.0 to 1.0) so they scale
    // fluidly on any screen resize.
    const dots = DOT_SPECS.map((spec, index) => {
      // Distribute initial positions across the viewport with organic spread
      const angle = (index / DOT_SPECS.length) * Math.PI * 2
      const spread = 0.22 + (index % 5) * 0.06

      // Speed inversely proportional to size: larger dots meander slower, smaller dots drift slightly faster
      const baseSpeed = 0.14 + (1 - spec.sizeRatio) * 0.26

      return {
        relX: 0.5 + Math.cos(angle) * spread,
        relY: 0.5 + Math.sin(angle) * spread,
        sizeRatio: spec.sizeRatio,
        speed: baseSpeed,
        angle: Math.random() * Math.PI * 2,
        angularVelocity: (Math.random() - 0.5) * 0.02,
        pulseRate: 0.0006 + Math.random() * 0.0006,
        pulseOffset: Math.random() * Math.PI * 2,
        baseHue: spec.hue,
        hueShiftRate: 0.015 + Math.random() * 0.015,
        sat: spec.sat,
        light: spec.light,
        alpha: spec.alpha,
        isSmall: spec.sizeRatio <= 0.15,
      }
    })

    // Handle visibility to pause rendering when tab is inactive (efficient-background-processing)
    const handleVisibility = () => {
      if (document.hidden) {
        isRunning = false
        if (animationFrameId) cancelAnimationFrame(animationFrameId)
      } else {
        if (!isRunning) {
          isRunning = true
          lastTime = performance.now()
          animationFrameId = requestAnimationFrame(render)
        }
      }
    }

    document.addEventListener('visibilitychange', handleVisibility)

    let lastTime = performance.now()

    const render = (currentTime) => {
      if (!isRunning) return

      const dt = Math.min(currentTime - lastTime, 64) / 16.66
      lastTime = currentTime

      const scaledW = canvas.width
      const scaledH = canvas.height
      if (scaledW <= 0 || scaledH <= 0) {
        animationFrameId = requestAnimationFrame(render)
        return
      }

      // Complex, dark, rich purple-based background gradient
      const baseGrad = ctx.createLinearGradient(0, 0, scaledW, scaledH)
      baseGrad.addColorStop(0, '#1d0a38')    // Deep glowing violet-purple
      baseGrad.addColorStop(0.32, '#120526') // Midnight purple
      baseGrad.addColorStop(0.68, '#180830') // Deep plum/indigo
      baseGrad.addColorStop(1, '#080312')    // Dark obsidian purple

      ctx.fillStyle = baseGrad
      ctx.fillRect(0, 0, scaledW, scaledH)

      // Ambient radial depth pool in upper-left quadrant
      const depthGrad = ctx.createRadialGradient(
        scaledW * 0.3,
        scaledH * 0.2,
        0,
        scaledW * 0.3,
        scaledH * 0.2,
        Math.max(scaledW, scaledH) * 0.85
      )
      depthGrad.addColorStop(0, 'rgba(64, 20, 105, 0.45)') // Luminous deep purple aura
      depthGrad.addColorStop(0.45, 'rgba(28, 8, 52, 0.22)')
      depthGrad.addColorStop(1, 'rgba(8, 3, 18, 0)')

      ctx.fillStyle = depthGrad
      ctx.fillRect(0, 0, scaledW, scaledH)

      // Speed scale relative to viewport width to ensure serene, harmonious pacing across devices
      const speedScale = Math.max(0.6, Math.min(1.6, scaledW / 500))

      // Draw dots from largest to smallest for natural layering and glow definition
      for (const dot of dots) {
        // Meander with gentle steering
        dot.angle += dot.angularVelocity * dt
        dot.angularVelocity += (Math.random() - 0.5) * 0.002
        dot.angularVelocity = Math.max(-0.025, Math.min(0.025, dot.angularVelocity))

        // Isotropic pixel displacement in canvas coordinates
        const dx = Math.cos(dot.angle) * dot.speed * speedScale * dt
        const dy = Math.sin(dot.angle) * dot.speed * speedScale * dt

        // Advance relative viewport position
        dot.relX += dx / scaledW
        dot.relY += dy / scaledH

        // Dynamically compute base radius from current viewport width:
        // sizeRatio strictly bounds dot diameter between 5% and 70% of screen width
        const baseRadius = (scaledW * dot.sizeRatio) / 2

        // Relative wrap margins to seamlessly wrap dots outside the visible frame
        const marginX = (dot.sizeRatio / 2) * 0.7
        const marginY = (baseRadius / scaledH) * 0.7

        if (dot.relX < -marginX) dot.relX = 1 + marginX
        if (dot.relX > 1 + marginX) dot.relX = -marginX
        if (dot.relY < -marginY) dot.relY = 1 + marginY
        if (dot.relY > 1 + marginY) dot.relY = -marginY

        // Dynamic pulse and hue rotation
        const pulse = 1 + Math.sin(currentTime * dot.pulseRate + dot.pulseOffset) * 0.15
        const currentRadius = baseRadius * pulse
        const currentHue = (dot.baseHue + Math.sin(currentTime * 0.0002 * dot.hueShiftRate) * 30 + 360) % 360

        // Responsive position in canvas pixels
        const px = dot.relX * scaledW
        const py = dot.relY * scaledH

        // Create radial gradient for soft falloff
        const grad = ctx.createRadialGradient(
          px,
          py,
          0,
          px,
          py,
          Math.max(4, currentRadius)
        )

        if (dot.isSmall) {
          // Smaller dots: more distinct luminous core with radiant soft halo
          grad.addColorStop(0, `hsla(${currentHue}, ${dot.sat}%, ${dot.light}%, ${dot.alpha})`)
          grad.addColorStop(0.35, `hsla(${currentHue}, ${dot.sat}%, ${Math.max(15, dot.light - 10)}%, ${dot.alpha * 0.55})`)
          grad.addColorStop(0.75, `hsla(${currentHue}, ${dot.sat}%, ${Math.max(10, dot.light - 20)}%, ${dot.alpha * 0.15})`)
          grad.addColorStop(1, `hsla(${currentHue}, ${dot.sat}%, ${Math.max(10, dot.light - 25)}%, 0)`)
        } else {
          // Larger orbs: wide, lush ambient gradient falloff
          grad.addColorStop(0, `hsla(${currentHue}, ${dot.sat}%, ${dot.light}%, ${dot.alpha})`)
          grad.addColorStop(0.5, `hsla(${currentHue}, ${dot.sat}%, ${Math.max(15, dot.light - 10)}%, ${dot.alpha * 0.45})`)
          grad.addColorStop(1, `hsla(${currentHue}, ${dot.sat}%, ${Math.max(10, dot.light - 20)}%, 0)`)
        }

        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(px, py, Math.max(4, currentRadius), 0, Math.PI * 2)
        ctx.fill()

        // For the smallest dots, add an extra bright core so they read as crisp meandering dots
        if (dot.isSmall) {
          ctx.fillStyle = `hsla(${currentHue}, 95%, 85%, ${Math.min(1, dot.alpha * 1.5)})`
          ctx.beginPath()
          ctx.arc(px, py, Math.max(2, currentRadius * 0.22), 0, Math.PI * 2)
          ctx.fill()
        }
      }

      animationFrameId = requestAnimationFrame(render)
    }

    animationFrameId = requestAnimationFrame(render)

    return () => {
      isRunning = false
      if (animationFrameId) cancelAnimationFrame(animationFrameId)
      if (resizeObserver) resizeObserver.disconnect()
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [])

  return (
    <Box
      ref={containerRef}
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        zIndex: 0,
        pointerEvents: 'none',
        background: 'radial-gradient(ellipse at 25% 20%, #1f0b38 0%, #110524 50%, #070211 100%)',
      }}
    >
      <Box
        component="canvas"
        ref={canvasRef}
        sx={{
          position: 'absolute',
          top: '-12%',
          left: '-12%',
          width: '124%',
          height: '124%',
          filter: 'blur(68px)',
          transform: 'translateZ(0)',
          willChange: 'transform',
        }}
      />
    </Box>
  )
}
