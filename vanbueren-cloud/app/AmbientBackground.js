'use client'

import { useEffect, useRef } from 'react'
import { Box } from '@mui/material'

// Unified specifications covering 5% to 70% of screen width:
// Mostly deep, highly saturated purples and blues, with vibrant complementary accents (cyan, magenta, coral)
const DOT_SPECS = [
  // Massive ambient orbs (50% to 70% width) - deep, saturated purples & blues
  { sizeRatio: 0.70, hue: 275, sat: 92, light: 26, alpha: 0.42 }, // 70% width - rich royal violet (max size)
  { sizeRatio: 0.62, hue: 230, sat: 94, light: 24, alpha: 0.44 }, // 62% width - vivid midnight ocean blue
  { sizeRatio: 0.54, hue: 288, sat: 90, light: 27, alpha: 0.40 }, // 54% width - deep saturated purple
  { sizeRatio: 0.48, hue: 218, sat: 95, light: 28, alpha: 0.40 }, // 48% width - intense cobalt blue

  // Medium gradient pools (20% to 40% width) - rich blues, purples, and fresh vibrant accents
  { sizeRatio: 0.40, hue: 265, sat: 88, light: 32, alpha: 0.36 }, // 40% width - saturated indigo
  { sizeRatio: 0.35, hue: 235, sat: 92, light: 30, alpha: 0.36 }, // 35% width - vivid sapphire
  { sizeRatio: 0.30, hue: 185, sat: 96, light: 34, alpha: 0.32 }, // 30% width - intense cyan accent
  { sizeRatio: 0.25, hue: 325, sat: 92, light: 34, alpha: 0.30 }, // 25% width - vivid magenta/orchid accent
  { sizeRatio: 0.22, hue: 250, sat: 90, light: 32, alpha: 0.34 }, // 22% width - rich blue-violet
  { sizeRatio: 0.18, hue: 282, sat: 94, light: 36, alpha: 0.34 }, // 18% width - saturated purple accent

  // Smaller floating dots (5% to 15% width) - concentrated glowing points of saturated light
  { sizeRatio: 0.15, hue: 198, sat: 98, light: 42, alpha: 0.38 }, // 15% width - intense electric cyan
  { sizeRatio: 0.13, hue: 338, sat: 95, light: 42, alpha: 0.36 }, // 13% width - vivid neon magenta
  { sizeRatio: 0.11, hue: 272, sat: 96, light: 46, alpha: 0.42 }, // 11% width - rich luminous violet
  { sizeRatio: 0.09, hue: 222, sat: 98, light: 48, alpha: 0.42 }, // 9% width - intense azure blue
  { sizeRatio: 0.08, hue: 352, sat: 95, light: 46, alpha: 0.35 }, // 8% width - vivid ruby/coral accent
  { sizeRatio: 0.07, hue: 188, sat: 100, light: 50, alpha: 0.44 }, // 7% width - radiant neon teal
  { sizeRatio: 0.06, hue: 288, sat: 96, light: 50, alpha: 0.46 }, // 6% width - vivid electric violet dot
  { sizeRatio: 0.05, hue: 212, sat: 100, light: 52, alpha: 0.52 }, // 5% width - vivid electric blue dot (min size)
  { sizeRatio: 0.05, hue: 178, sat: 100, light: 52, alpha: 0.48 }, // 5% width - vivid electric cyan dot (min size)
  { sizeRatio: 0.05, hue: 318, sat: 98, light: 50, alpha: 0.46 }, // 5% width - vivid hot magenta dot (min size)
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

      // Complex, dark, highly saturated purple-based background gradient
      const baseGrad = ctx.createLinearGradient(0, 0, scaledW, scaledH)
      baseGrad.addColorStop(0, '#150328')    // Intense dark saturated violet
      baseGrad.addColorStop(0.32, '#0c011e') // Deep saturated midnight purple
      baseGrad.addColorStop(0.68, '#120224') // Intense saturated dark indigo/plum
      baseGrad.addColorStop(1, '#050010')    // Deep saturated obsidian purple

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
      depthGrad.addColorStop(0, 'rgba(68, 8, 118, 0.48)') // Saturated deep purple aura
      depthGrad.addColorStop(0.45, 'rgba(26, 3, 52, 0.24)')
      depthGrad.addColorStop(1, 'rgba(5, 0, 16, 0)')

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
          grad.addColorStop(0.35, `hsla(${currentHue}, ${dot.sat}%, ${Math.max(10, dot.light - 8)}%, ${dot.alpha * 0.6})`)
          grad.addColorStop(0.75, `hsla(${currentHue}, ${dot.sat}%, ${Math.max(6, dot.light - 16)}%, ${dot.alpha * 0.18})`)
          grad.addColorStop(1, `hsla(${currentHue}, ${dot.sat}%, ${Math.max(4, dot.light - 22)}%, 0)`)
        } else {
          // Larger orbs: wide, lush ambient gradient falloff
          grad.addColorStop(0, `hsla(${currentHue}, ${dot.sat}%, ${dot.light}%, ${dot.alpha})`)
          grad.addColorStop(0.5, `hsla(${currentHue}, ${dot.sat}%, ${Math.max(10, dot.light - 8)}%, ${dot.alpha * 0.5})`)
          grad.addColorStop(1, `hsla(${currentHue}, ${dot.sat}%, ${Math.max(4, dot.light - 16)}%, 0)`)
        }

        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(px, py, Math.max(4, currentRadius), 0, Math.PI * 2)
        ctx.fill()

        // For the smallest dots, add an extra bright core with vivid saturated color
        if (dot.isSmall) {
          ctx.fillStyle = `hsla(${currentHue}, 100%, 65%, ${Math.min(1, dot.alpha * 1.4)})`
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
        background: 'radial-gradient(ellipse at 25% 20%, #150328 0%, #0c011e 50%, #050010 100%)',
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
      {/* Soft, relatively transparent black vignette around the outside perimeter */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          background: 'radial-gradient(ellipse at center, rgba(0, 0, 0, 0) 45%, rgba(0, 0, 0, 0.28) 75%, rgba(0, 0, 0, 0.62) 100%)',
        }}
      />
    </Box>
  )
}
