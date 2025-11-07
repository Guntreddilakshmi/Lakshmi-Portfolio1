"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

export default function Hero() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section className="min-h-screen pt-20 flex items-center justify-center px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8 flex justify-center">
          <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-accent shadow-lg">
            <Image src="/lakshmi-profile.jpg" alt="Guntreddi Lakshmi" fill className="object-cover" priority />
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6">
          Guntreddi <span className="text-accent">Lakshmi</span>
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-4">Full Stack Developer & AI/ML Enthusiast</p>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
          Building scalable web applications with React, Node.js, and modern web technologies. Passionate about
          problem-solving and collaborative development.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#projects"
            className="px-8 py-3 bg-accent text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-8 py-3 border border-accent text-accent font-semibold rounded-lg hover:bg-accent/10 transition-colors"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  )
}
