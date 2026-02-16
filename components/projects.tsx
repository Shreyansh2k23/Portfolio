"use client"

import { useState, useRef } from "react"
import { motion, useInView } from "framer-motion"
import ProjectCard from "./project-card"
import AnimatedText from "./animated-text"
import { link } from "fs"
import { GitBranch, Github } from "lucide-react"

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("all")
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const projects = [
    {
      id: 1,
      title: "Pharma Care",
      description:
        "A modern e-commerce platform with real-time inventory, payment processing, and user authentication.",
      image: "/pharmacarePic.PNG",
      tags: ["HTML", "CSS", "BootStrap", "JavaScript", "Firebase"],
      github: "https://github.com/Shreyansh2k23/Pharma-Care-",
      link: "https://shreyansh-pharmacare.netlify.app/",
      category: "web development",
    },
    {
      id: 2,
      title: "Get Connects",
      description: "A real-time Chat application that uses to chat between two person with media sharing.",
      image: "/get-Connects.PNG",
      tags: ["React.js", "MongoDB", "DaisyUI", "JavaScript", "Socket.IO"],
      github: "https://github.com/Shreyansh2k23/chat-app",
      link: "https://chat-app-three-eosin.vercel.app/",
      category: "mern",
    },
    {
      id: 3,
      title: "Social Media Post Content Analyzer",
      description: "An application that analyzes social media posts and suggests engagement improvements.",
      image: "/Postsocialpic.PNG",
      tags: ["Three.js", "Python", "Flask", "GSAP", "Gemini API"],
      github: "https://github.com/Shreyansh2k23/Content-Analyzer",
      link: "https://content-analyzer-woad.vercel.app/",
      category: "UI/UX"
    },
    {
      id: 4,
      title: "College Alumni Connects",
      description: "A platform for college alumni to connect, network, and stay updated with campus events.",
      image: "/collegeconnects.png",
      tags: ["React.js", "MongoDB", "Tailwind CSS", "DaisyUI", "Socket.IO", "Redux", "Crypto.js"],
      github: "https://github.com/Shreyansh2k23/AlumniConnects",
      link: "https://alumni-connects-five.vercel.app/",
      category: "fullstack",
    },
    {
      id: 5,
      title: "Smart Bookmarked App",
      description: "Feature-rich social media application with real-time messaging, posts, and user interactions.",
      image: "/smartbookmarked.png",
      tags: ["Next.js", "Supabase", "Tailwind CSS", "TypeScript", "Google OAuth"],
      github: "https://github.com/Shreyansh2k23/Smart-Bookmarked-App",
      link: "https://smart-bookmarked-app.vercel.app/",
      category: "mobile/web development",
    },
    // {
    //   id: 6,
    //   title: "3D Portfolio Website",
    //   description: "Creative portfolio website featuring 3D elements, animations, and interactive components.",
    //   image: "/placeholder.svg?height=600&width=800",
    //   tags: ["Three.js", "GSAP", "React", "Framer Motion"],
    //   link: "#",
    //   category: "3d",
    // },
  ]

  const filteredProjects =
    activeFilter === "all" ? projects : projects.filter((project) => project.category === activeFilter)

  const filters = [
    { name: "All", value: "all" },
    { name: "Full Stack", value: "fullstack" },
    { name: "MERN", value: "mern" },
    { name: "UI/UX", value: "UI/UX" },
    { name: "Web Development", value: "web development" },
    // { name: "Mobile", value: "mobile" },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  return (
    <section id="projects" className="py-20 px-6 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black via-purple-950/10 to-black -z-10"></div>

      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <AnimatedText text="Featured Projects" />
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 mx-auto mb-8"></div>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              A curated collection of my work — blending code, creativity, and real-world impact.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-3 mt-10"
          >
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeFilter === filter.value
                    ? "bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 text-white"
                    : "bg-gray-900 text-gray-400 hover:text-white"
                }`}
              >
                {filter.name}
              </button>
            ))}
          </motion.div>
        </div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
