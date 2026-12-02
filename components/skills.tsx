"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import AnimatedText from "./animated-text"

export default function Skills() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"])

  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        { name: "React", level: 90 },
        { name: "Next.js", level: 85 },
        { name: "TypeScript", level: 80 },
        { name: "TailwindCSS", level: 95 },
        { name: "Framer Motion", level: 85 },
      ],
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js", level: 85 },
        { name: "Express", level: 80 },
        { name: "MongoDB", level: 75 },
        { name: "PostgreSQL", level: 70 },
        { name: "GraphQL", level: 65 },
      ],
    },
    {
      title: "Other",
      skills: [
        { name: "Three.js", level: 75 },
        { name: "GSAP", level: 70 },
        { name: "Docker", level: 65 },
        { name: "Git", level: 90 },
        { name: "Figma", level: 80 },
      ],
    },
  ]

  return (
    <section id="skills" ref={containerRef} className="py-20 px-6 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black via-purple-950/10 to-black -z-10"></div>

      <div className="container mx-auto max-w-6xl">
        <motion.div style={{ y }} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <AnimatedText text="My Skills" />
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 mx-auto mb-8"></div>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              I've developed expertise in various technologies and tools throughout my career. Here's an overview of my
              technical skills and proficiency levels.
            </p>
          </motion.div>
        </motion.div>

        {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              className="p-6 rounded-xl bg-gray-900/50 backdrop-blur-sm border border-gray-800"
            >
              <h3 className="text-xl font-bold mb-6 text-center">{category.title}</h3>

              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-300">{skill.name}</span>
                      <span className="text-gray-400">{skill.level}%</span>
                    </div>
                    <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + skillIndex * 0.1 }}
                        className="h-full rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500"
                      ></motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div> */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 text-center"
        >
          {[
            "HTML5",
            "CSS3",
            "JavaScript",
            "React",
            "Node.js",
            "Express",
            "MongoDB",
            "MySQL",
            "TypeScript",
            "Next.js",
            "TailwindCSS",
            "DaisyUi",
            "Python",
            "Git",
            "Github",
            "Figma",
            "AWS",
            "GCP",
            "TCP/IP"
          ].map((tech, index) => (
            <div
              key={index}
              className="py-3 px-4 rounded-lg bg-gray-900/30 border border-gray-800 text-gray-300 text-sm"
            >
              {tech}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
