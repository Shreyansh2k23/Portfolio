"use client"

import { useEffect, useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowDown } from "lucide-react"
import AnimatedText from "./animated-text"
import MagneticButton from "./magnetic-button"
import TextType from "./backgrAnimate/TextType"
export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  // Parallax effect for background gradient
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return

      const { clientX, clientY } = e
      const { width, height } = containerRef.current.getBoundingClientRect()

      const x = (clientX / width - 0.5) * 20
      const y = (clientY / height - 0.5) * 20

      containerRef.current.style.setProperty("--x", `${x}px`)
      containerRef.current.style.setProperty("--y", `${y}px`)
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden"
      style={{
        background:
          "radial-gradient(circle at calc(50% + var(--x, 0px)) calc(50% + var(--y, 0px)), rgba(123, 31, 162, 0.15), transparent 40%)",
      }}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500/10 rounded-full filter blur-3xl animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-pink-500/10 rounded-full filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-rose-500/10 rounded-full filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      <motion.div className="relative z-10 text-center px-6 max-w-5xl" style={{ y, opacity }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 inline-block"
        >
          <span className="px-4 py-1.5 rounded-full border border-gray-700 text-sm font-medium bg-gray-900/50 backdrop-blur-sm">
            Full-Stack Developer / Software Innovator
          </span>
        </motion.div>

        <h3 className="text-4xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
          <AnimatedText text="Hi I'm Shreyansh Gupta" />
          <span className="block mt-2">
            <AnimatedText
              text="Crafting Digital Experiences That Truly Matter"
              className="bg-clip-text text-transparent bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500"
            />
            {/* <TextType 
            className="bg-clip-text text-transparent bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500"
  text="Crafting Digital Experiences That Truly Matter"
  
  typingSpeed={75}
  pauseDuration={1500}
  showCursor={true}
  cursorCharacter="|"
/> */}
          </span>
        </h3>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="text-lg md:text-xl text-gray-300 mb-10 max-w-3xl mx-auto"
        >
          I focus on crafting clean, modern web apps with powerful functionality and user-centric design.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <MagneticButton>
            <a
              href="#projects"
              className="px-8 py-4 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 text-white font-medium relative overflow-hidden group"
            >
              <span className="relative z-10">View My Work</span>
              <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
            </a>
          </MagneticButton>

          <MagneticButton>
            <a
              href="#contact"
              className="px-8 py-4 rounded-full border border-gray-700 hover:border-gray-500 text-white font-medium transition-colors duration-300"
            >
              Contact Me
            </a>
          </MagneticButton>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5 }}>
          <a
            href="#projects"
            className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-700 text-gray-400 hover:text-white hover:border-gray-500 transition-colors duration-300"
          >
            <ArrowDown size={18} />
          </a>
        </motion.div>
      </motion.div>
      
    </section>
  )
}
