"use client"

import Link from "next/link"
import { useContext, useEffect, useRef, useState } from "react"
import { LightsOn } from "@/components/LightsOut"
import { playSfx, stopSfx } from "@/lib/sound"

// Click targets over parts of hero.svg, in % of its viewBox (-90 -65 1580 1200),
// each with a thought cloud that shows while its sound plays for `ms`.
const hotspots = [
  {
    label: "Camera",
    sound: "/sounds/camerareel.mpeg",
    ms: 4000,
    think: "Lights, camera… rolling!",
    box: { left: "9%", top: "6%", width: "24%", height: "35%" },
    cloud: { left: "-2%", top: "-9%" },
  },
  {
    label: "Phone",
    sound: "/sounds/phonebuzz.mpeg",
    ms: 2600,
    think: "Bzzz… client calling!",
    box: { left: "71%", top: "34%", width: "14%", height: "27%" },
    cloud: { right: "16%", top: "23%" },
  },
]
type Hotspot = (typeof hotspots)[number]
const INTRO_MS = 2000 // let the svg's icons pop in first
const GAP_MS = 700

export function Hero() {
  const lit = useContext(LightsOn)
  const [say, setSay] = useState<Hotspot | null>(null)
  const hide = useRef<ReturnType<typeof setTimeout>>(undefined)
  const section = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.5 })
    io.observe(section.current!)
    return () => io.disconnect()
  }, [])

  // silent while the tab is hidden, the window minimized or another window has focus
  const [awake, setAwake] = useState(false)
  useEffect(() => {
    const sync = () => setAwake(!document.hidden && document.hasFocus())
    sync()
    document.addEventListener("visibilitychange", sync)
    window.addEventListener("focus", sync)
    window.addEventListener("blur", sync)
    return () => {
      document.removeEventListener("visibilitychange", sync)
      window.removeEventListener("focus", sync)
      window.removeEventListener("blur", sync)
    }
  }, [])

  const play = (h: Hotspot) => {
    playSfx(h.sound, 0.4, h.ms)
    setSay(h)
    clearTimeout(hide.current)
    hide.current = setTimeout(() => setSay(null), h.ms)
  }

  // once the lights are on: camera rolls, then the phone buzzes, on repeat while the hero is in view
  useEffect(() => {
    if (!lit || !inView || !awake) return
    let t: ReturnType<typeof setTimeout>
    const step = (i: number) => {
      const h = hotspots[i]
      play(h)
      t = setTimeout(() => step((i + 1) % hotspots.length), h.ms + GAP_MS)
    }
    t = setTimeout(() => step(0), INTRO_MS)
    return () => {
      clearTimeout(t)
      clearTimeout(hide.current)
      hotspots.forEach((h) => stopSfx(h.sound))
      setSay(null)
    }
  }, [lit, inView, awake])

  return (
    <section ref={section} className="hero2">
      <div>
        <h1 className="display hero2-title">
          Ads, films and campaigns that make people say <em>Arrey Waah.</em>
        </h1>
        <p className="hero2-sub">
          You bring the spark of an idea. We sculpt it into ad films, corporate films, creative content, videos, reels and more that people can’t stop watching.
        </p>
        <div className="hero2-cta">
          <Link href="/contact" className="btn">Get in touch →</Link>
          <Link href="/our-work" className="btn btn-ghost">See our work</Link>
        </div>
      </div>
      <div className="hero2-art">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/hero/hero.svg" alt="" draggable={false} />
        {hotspots.map((h) => (
          <button key={h.label} type="button" className="hero2-hot" style={h.box} aria-label={`Play ${h.label.toLowerCase()} sound`} onClick={() => play(h)} />
        ))}
        {say && (
          <p key={say.label} className="hero2-think" style={say.cloud} aria-hidden>
            {say.think}
          </p>
        )}
      </div>
    </section>
  )
}
