'use client'

import { useEffect, useRef } from 'react'

export function CursorFollower() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const posX = useRef(0)
  const posY = useRef(0)
  const mouseX = useRef(0)
  const mouseY = useRef(0)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.current = e.clientX
      mouseY.current = e.clientY
    }

    window.addEventListener('mousemove', handleMouseMove)

    const animate = () => {
      // Smooth follow effect with lag
      posX.current += (mouseX.current - posX.current) * 0.1
      posY.current += (mouseY.current - posY.current) * 0.1

      if (cursorRef.current) {
        cursorRef.current.style.left = posX.current + 'px'
        cursorRef.current.style.top = posY.current + 'px'
      }

      requestAnimationFrame(animate)
    }

    const animationId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <>
      {/* Main cursor follower */}
      <div
        ref={cursorRef}
        className="pointer-events-none fixed w-6 h-6 border-2 border-primary rounded-full mix-blend-multiply z-50"
        style={{
          boxShadow: '0 0 20px rgba(31, 117, 147, 0.4)',
          transition: 'opacity 0.3s ease',
        }}
      />
      {/* Inner dot */}
      <div
        className="pointer-events-none fixed w-2 h-2 bg-primary rounded-full mix-blend-multiply z-50"
        style={{
          left: `${mouseX.current}px`,
          top: `${mouseY.current}px`,
          transition: 'left 0.05s ease, top 0.05s ease',
        }}
      />
    </>
  )
}
