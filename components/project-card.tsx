"use client"

import type React from "react"

import { useState, useRef } from "react"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import Image from "next/image"

interface ProjectProps {
  project: {
    id: number
    title: string
    description: string
    image: string
    tags: string[]
    link: string
    github: string
    category: string
  }
}

export default function ProjectCard({ project }: ProjectProps) {
  const [isHovered, setIsHovered] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return

    const { left, top, width, height } = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - left) / width
    const y = (e.clientY - top) / height

    const rotateX = 10 - y * 20
    const rotateY = x * 20 - 10

    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
  }

  const handleMouseLeave = () => {
    if (!cardRef.current) return
    cardRef.current.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)"
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  }

  return (
    <motion.div variants={cardVariants} className="h-full">
      <div
        ref={cardRef}
        className="relative h-full overflow-hidden rounded-xl bg-gray-900/50 backdrop-blur-sm border border-gray-800 transition-all duration-300"
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => {
          setIsHovered(false)
          handleMouseLeave()
        }}
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="relative h-56 overflow-hidden">
          <Image
            src={ project.image || "/placeholder.svg"}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-700"
            style={{ transform: isHovered ? "scale(1.05)" : "scale(1)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-70"></div>
        </div>

        <div className="p-6" style={{ transform: "translateZ(20px)" }}>
          <h3 className="text-xl font-bold mb-2">{project.title}</h3>
          <p className="text-gray-300 mb-4">{project.description}</p>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag, index) => (
              <span key={index} className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-gray-800 text-gray-300">
                {tag}
              </span>
            ))}
          </div>

          <div className="flex gap-4">
            <a
              href={project.github}
              className="inline-flex items-center text-sm font-medium text-purple-400 hover:text-pink-400 transition-colors"
            >
              View GitHub <ArrowUpRight size={16} className="ml-1" />
            </a>

            <a
              href={project.link}
              className="inline-flex items-center text-sm font-medium text-purple-400 hover:text-pink-400 transition-colors"
            >
              View Project <ArrowUpRight size={16} className="ml-1" />
            </a>
          </div>

        </div>

        {/* Gradient border effect on hover */}
        <div
          className="absolute inset-0 rounded-xl transition-opacity duration-300 pointer-events-none"
          style={{
            opacity: isHovered ? 1 : 0,
            background: "linear-gradient(45deg, rgba(168, 85, 247, 0.4), rgba(236, 72, 153, 0.4)) border-box",
            mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            maskComposite: "xor",
            WebkitMaskComposite: "xor",
            padding: "1px",
          }}
        />
      </div>
    </motion.div>
  )
}
