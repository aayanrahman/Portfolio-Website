"use client"

import { useEffect, useRef, useState } from "react"
import Section from "./Section"
import { stickers } from "@/lib/images"

export default function About() {
  const canRef = useRef<HTMLImageElement>(null)
  const [rotate, setRotate] = useState(-8)

  useEffect(() => {
    const onScroll = () => {
      if (!canRef.current) return
      const { top, height } = canRef.current.getBoundingClientRect()
      const progress = 1 - (top + height / 2) / window.innerHeight
      const clamped = Math.max(0, Math.min(1, progress))
      setRotate(-8 + clamped * 18)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener("scroll", onScroll)
  }, [])
  return (
    <Section id="about" title="About" accent="mint">
      <div className="flex items-center gap-8 lg:gap-16">
        <div className="flex-1 max-w-3xl">
          <p className="text-lg leading-relaxed text-[#6B6B6B]">
            I’m an Electrical Engineering student at the University of Waterloo. I just finished my second internship at <span className="text-black font-medium">Relay Financial</span>, where I built mobile banking features in React Native, including leading Duo support, check deposit OCR, and working on Zelle payments. Before that, at <span className="text-black font-medium">Gravity RV</span>, I wrote BLE firmware in C for ESP32s, built a React Native app for wireless motor control, and spent a lot of time soldering, making wiring harnesses, and plasma cutting.
          </p>
          <p className="text-lg leading-relaxed text-[#6B6B6B] mt-4">
            Outside of work, I design PCBs in Altium and KiCad for <span className="text-black font-medium">Waterloo Formula Electric</span> and <span className="text-black font-medium">Rocketry</span>. I like working where software meets the physical world, mostly the stuff that can actually break in satisfying ways.
          </p>
        </div>
        
        <div className="hidden lg:flex shrink-0 items-end justify-center">
          <img
            ref={canRef}
            src={stickers.redbull}
            alt=""
            aria-hidden="true"
            className="h-52 w-auto object-contain drop-shadow-md transition-transform duration-75"
            style={{ transform: `rotate(${rotate}deg)` }}
          />
        </div>
      </div>
    </Section>
  )
}