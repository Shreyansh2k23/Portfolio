"use client"
import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import Hero from "@/components/hero"
import Projects from "@/components/projects"
import About from "@/components/about"
import Skills from "@/components/skills"
import Contact from "@/components/contact"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import CustomCursor from "@/components/custom-cursor"
import { Toaster } from "@/components/ui/toaster"
import LightRays from "@/components/backgrAnimate/LightRays"
import Orb from "@/components/backgrAnimate/Squares"
import Squares from "@/components/backgrAnimate/Squares"
export default function Home() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  const progressOpacity = useTransform(scrollYProgress, [0, 0.05, 0.95, 1], [0, 1, 1, 0])
  const progressHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

  return (
    <main ref={containerRef} className="relative bg-black text-white overflow-hidden">
      <CustomCursor />
      <Navbar />

      {/* Progress Bar */}
      <motion.div
        className="fixed left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-500 via-pink-500 to-rose-500 z-50"
        style={{ height: progressHeight, opacity: progressOpacity }}
      />

      {/* <Hero /> */}
      
      <div className="relative z-0">
          <div className="absolute inset-0 z-0">
            <LightRays />
          </div>

          <div className="relative z-10">
            <Hero />
          </div>
        </div>
      <Projects />
      <div className="relative z-0">
          <div className="absolute inset-0 z-0">
            <Squares/>
          </div>

          <div className="relative z-10">
            <About />
          </div>
        </div>
      {/* <About /> */}
      <Skills />
      <Contact />
      <Footer />
      <Toaster />
    </main>
  )
}
