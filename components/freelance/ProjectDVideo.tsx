'use client'

import { useEffect, useRef } from 'react'

export default function ProjectDVideo({ label }: { label: string }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    const update = () => {
      if (!visible || motion.matches || document.hidden) {
        video.pause()
      } else {
        video.play().catch(() => {
          // Native controls remain available if the browser blocks autoplay.
        })
      }
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= 0.35
        update()
      },
      { threshold: 0.35 }
    )
    observer.observe(video)
    motion.addEventListener('change', update)
    document.addEventListener('visibilitychange', update)
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', update)
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  return (
    <video
      ref={ref}
      muted
      playsInline
      loop
      controls
      preload="none"
      width={1280}
      height={720}
      className="block h-auto w-full"
      poster="/projectd-poster.webp"
      src="/projectd.mp4"
      aria-label={label}
    />
  )
}
