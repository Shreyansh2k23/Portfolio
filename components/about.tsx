"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Code, Server, Database, Palette, Lightbulb, Rocket } from "lucide-react"
import AnimatedText from "./animated-text"
import MagneticButton from "./magnetic-button"

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"])

  const services = [
    {
      icon: <Code className="h-6 w-6 text-purple-400" />,
      title: "Web Development",
      description: "Building responsive, performant websites and web applications using modern technologies.",
    },
    {
      icon: <Server className="h-6 w-6 text-pink-400" />,
      title: "Backend Development",
      description: "Creating robust server-side applications, APIs, and database architectures.",
    },
    {
      icon: <Database className="h-6 w-6 text-rose-400" />,
      title: "Database Design",
      description: "Designing efficient database schemas and implementing data management solutions.",
    },
    {
      icon: <Palette className="h-6 w-6 text-purple-400" />,
      title: "UI/UX Design",
      description: "Crafting intuitive user interfaces and engaging user experiences.",
    },
    {
      icon: <Lightbulb className="h-6 w-6 text-pink-400" />,
      title: "Creative Solutions",
      description: "Solving complex problems with innovative and efficient approaches.",
    },
    {
      icon: <Rocket className="h-6 w-6 text-rose-400" />,
      title: "Performance Optimization",
      description: "Enhancing application speed, responsiveness, and overall performance.",
    },
  ]

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="about" ref={containerRef} className="py-20 px-6 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-purple-500/5 rounded-full filter blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-rose-500/5 rounded-full filter blur-3xl"></div>

      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div style={{ y }} className="relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                <AnimatedText text="About Me" />
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 mb-8"></div>

              <div className="space-y-6 text-gray-300">

              
                <p>
                I'm a passionate full-stack developer and a 4th-year B.Tech CSE student, 
                with a strong focus on building modern, user-centric web applications. 
                I specialize in both frontend and backend technologies, 
                turning ideas into impactful digital experiences through clean code and thoughtful design.
                </p>
                <p>
                Over the past few years, I have worked on diverse projects — from Social Media Post Analyzer platforms to interactive 3D visualizations. 
                I’m constantly exploring new tools and trends to stay ahead in the evolving world of web development.

                </p>
                <p>
                  Outside of coding, I enjoy experimenting with UI/UX design, contributing to open-source, 
                  and sharing my learning journey through mentorship and technical writing.
                </p>
              </div>

              <div className="mt-8">
                <MagneticButton>
                  <a
                    href="#contact"
                    className="px-8 py-3 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 text-white font-medium inline-block"
                  >
                    Let's Connect
                  </a>
                </MagneticButton>
              </div>
            </motion.div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="p-6 rounded-xl bg-gray-900/50 backdrop-blur-sm border border-gray-800 hover:border-gray-700 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center mb-4">
                  {service.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                <p className="text-gray-400 text-sm">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
