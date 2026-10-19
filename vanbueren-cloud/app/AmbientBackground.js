'use client'

import { useEffect, useRef } from 'react'
import { Box } from '@mui/material'

// Deep purples, rich blues, and fresh complementary accents
const COLOR_CONFIGS = [
  // Deep Purples
  { baseHue: 275, sat: 75, light: 42, alpha: 0.38, radiusRatio: 0.28 },
  { baseHue: 260, sat: 70, light: 48, alpha: 0.34, radiusRatio: 0.24 },
  { baseHue: 290, sat: 80, light: 38, alpha: 0.36, radiusRatio: 0.26 },
  // Deep Blues
  { baseHue: 220, sat: 85, light: 44, alpha: 0.38, radiusRatio: 0.30 },
  { baseHue: 235, sat: 78, light: 40, alpha: 0.36, radiusRatio: 0.25 },
  { baseHue: 205, sat: 90, light: 46, alpha: 0.32, radiusRatio: 0.22 },
  // Complementary Fresh Accents
  { baseHue: 178, sat: 85, light: 50, alpha: 0.26, radiusRatio: 0.18 }, // Electric Cyan / Teal
  { baseHue: 325, sat: 80, light: 52, alpha: 0.24, radiusRatio: 0.19 }, // Neon Orchid / Magenta
  { baseHue: 350, sat: 78, light: 55, alpha: 0.20, radiusRatio: 0.16 }, // Soft Coral
]

export default function AmbientBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return

    let animationFrameId
    let isRunning = true

    // Internal low-res scaling for buttery 60fps performance through heavy blur
    const RESOLUTION_SCALE = 0.5

    let width = 0
    let height = 0

    const resize = () => {
      if (!canvas) return
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.max(100, Math.floor(width * RESOLUTION_SCALE))
      canvas.height = Math.max(100, Math.floor(height * RESOLUTION_SCALE))
    }

    resize()
    window.addEventListener('resize', resize)

    // Build orbs
    const minDim = Math.min(width, height)
    const orbs = COLOR_CONFIGS.map((config, index) => {
      const angle = (index / COLOR_CONFIGS.length) * Math.PI * 2
      const distance = minDim * (0.15 + (index % 3) * 0.1)
      return {
        x: (width / 2 + Math.cos(angle) * distance) * RESOLUTION_SCALE,
        y: (height / 2 + Math.sin(angle) * distance) * RESOLUTION_SCALE,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        baseRadius: Math.max(80, minDim * config.radiusRatio) * RESOLUTION_SCALE,
        radiusPulseRate: 0.0008 + Math.random() * 0.0006,
        radiusPulseOffset: Math.random() * Math.PI * 2,
        baseHue: config.baseHue,
        hueShiftRate: 0.015 + Math.random() * 0.015,
        sat: config.sat,
        light: config.light,
        alpha: config.alpha,
      }
    })

    // Build meandering glowing dots
    const NUM_DOTS = 18
    const DOT_HUES = [
      270, 280, 260, 220, 235, 210, // purples & blues
      180, 195, 320, 335, 45,       // fresh cyan, magenta, and a hint of warm gold
    ]

    const dots = Array.from({ length: NUM_DOTS }, (_, i) => {
      return {
        x: Math.random() * width * RESOLUTION_SCALE,
        y: Math.random() * height * RESOLUTION_SCALE,
        speed: 0.15 + Math.random() * 0.3,
        angle: Math.random() * Math.PI * 2,
        angularVelocity: (Math.random() - 0.5) * 0.02,
        baseRadius: (5 + Math.random() * 8) * RESOLUTION_SCALE,
        glowRadius: (24 + Math.random() * 28) * RESOLUTION_SCALE,
        hue: DOT_HUES[i % DOT_HUES.length],
        hueRate: 0.02 + Math.random() * 0.02,
        alpha: 0.35 + Math.random() * 0.35,
        pulseOffset: Math.random() * Math.PI * 2,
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

      // Deep, dark rich navy/purple void background
      ctx.fillStyle = '#07060c'
      ctx.fillRect(0, 0, scaledW, scaledH)

      // 1. Render Large Meandering Ambient Gradient Pools
      for (const orb of orbs) {
        orb.x += orb.vx * dt
        orb.y += orb.vy * dt

        // Gentle boundary rebound
        const padding = orb.baseRadius * 0.4
        if (orb.x < -padding) {
          orb.x = -padding
          orb.vx = Math.abs(orb.vx)
        } else if (orb.x > scaledW + padding) {
          orb.x = scaledW + padding
          orb.vx = -Math.abs(orb.vx)
        }

        if (orb.y < -padding) {
          orb.y = -padding
          orb.vy = Math.abs(orb.vy)
        } else if (orb.y > scaledH + padding) {
          orb.y = scaledH + padding
          orb.vy = -Math.abs(orb.vy)
        }

        const currentRadius = orb.baseRadius * (1 + Math.sin(currentTime * orb.radiusPulseRate + orb.radiusPulseOffset) * 0.22)
        const currentHue = (orb.baseHue + Math.sin(currentTime * 0.0002 * orb.hueShiftRate) * 35 + 360) % 360

        const grad = ctx.createRadialGradient(
          orb.x,
          orb.y,
          0,
          orb.x,
          orb.y,
          Math.max(10, currentRadius)
        )

        const coreColor = `hsla(${currentHue}, ${orb.sat}%, ${orb.light}%, ${orb.alpha})`
        const midColor = `hsla(${currentHue}, ${orb.sat}%, ${Math.max(15, orb.light - 10)}%, ${orb.alpha * 0.5})`
        const edgeColor = `hsla(${currentHue}, ${orb.sat}%, ${Math.max(10, orb.light - 20)}%, 0)`

        grad.addColorStop(0, coreColor)
        grad.addColorStop(0.55, midColor)
        grad.addColorStop(1, edgeColor)

        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(orb.x, orb.y, Math.max(10, currentRadius), 0, Math.PI * 2)
        ctx.fill()
      }

      // 2. Render Meandering Glowing Dots / Light Points
      for (const dot of dots) {
        dot.angle += dot.angularVelocity * dt
        dot.angularVelocity += (Math.random() - 0.5) * 0.003

        // Clamp angular velocity for gentle wandering curves
        dot.angularVelocity = Math.max(-0.025, Math.min(0.025, dot.angularVelocity))

        dot.x += Math.cos(dot.angle) * dot.speed * dt
        dot.y += Math.sin(dot.angle) * dot.speed * dt

        // Wrap around smoothly
        const wrapMargin = dot.glowRadius * 2
        if (dot.x < -wrapMargin) dot.x = scaledW + wrapMargin
        if (dot.x > scaledW + wrapMargin) dot.x = -wrapMargin
        if (dot.y < -wrapMargin) dot.y = scaledH + wrapMargin
        if (dot.y > scaledH + wrapMargin) dot.y = -wrapMargin

        const currentHue = (dot.hue + currentTime * 0.006 * dot.hueRate) % 360
        const pulse = 0.75 + Math.sin(currentTime * 0.002 + dot.pulseOffset) * 0.25
        const currentAlpha = dot.alpha * pulse
        const radius = dot.baseRadius * pulse
        const glow = dot.glowRadius * pulse

        // Outer soft radiant glow
        const dotGrad = ctx.createRadialGradient(
          dot.x,
          dot.y,
          0,
          dot.x,
          dot.y,
          Math.max(6, glow)
        )

        dotGrad.addColorStop(0, `hsla(${currentHue}, 90%, 70%, ${currentAlpha * 0.7})`)
        dotGrad.addColorStop(0.35, `hsla(${currentHue}, 85%, 60%, ${currentAlpha * 0.35})`)
        dotGrad.addColorStop(0.7, `hsla(${currentHue}, 80%, 50%, ${currentAlpha * 0.12})`)
        dotGrad.addColorStop(1, `hsla(${currentHue}, 75%, 45%, 0)`)

        ctx.fillStyle = dotGrad
        ctx.beginPath()
        ctx.arc(dot.x, dot.y, Math.max(6, glow), 0, Math.PI * 2)
        ctx.fill()

        // Distinct luminescent dot core
        ctx.fillStyle = `hsla(${currentHue}, 95%, 88%, ${Math.min(1, currentAlpha * 1.8)})`
        ctx.beginPath()
        ctx.arc(dot.x, dot.y, Math.max(2, radius), 0, Math.PI * 2)
        ctx.fill()
      }

      animationFrameId = requestAnimationFrame(render)
    }

    animationFrameId = requestAnimationFrame(render)

    return () => {
      isRunning = false
      if (animationFrameId) cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [])

  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        zIndex: 0,
        pointerEvents: 'none',
        backgroundColor: '#07060c',
      }}
    >
      <Box
        component="canvas"
        ref={canvasRef}
        sx={{
          position: 'absolute',
          top: '-8%',
          left: '-8%',
          width: '116%',
          height: '116%',
          filter: 'blur(55px)',
          transform: 'translateZ(0)',
          willChange: 'transform',
        }}
      />
    </Box>
  )
}
