"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlowingCard } from "@/components/ui/glowing-card";
import { ExternalLink, GitBranch } from "lucide-react";
import { MagneticButton } from "@/components/ui/magnetic-button";
import Link from "next/link";

const projects = [
  {
    title: "StockFlow ERP",
    description: "ERP system for beverage distribution and inventory management. Features multi-tenant backend, JWT/OAuth authentication, and real-time ledger balances.",
    tech: ["React.js", "Node.js", "Express.js", "PostgreSQL"],
    links: { github: "https://github.com/jainutkarshh/StockFlow-ERP", demo: "https://stock-flow-erp.vercel.app/" },
    image: "/images/erp.png"
  },
  {
    title: "Signal Jump Detector",
    description: "Computer vision traffic violation detection system. Utilizes YOLOv8 for object detection and Optical Flow for temporal smoothing and state machine validation.",
    tech: ["Python", "YOLOv8", "OpenCV", "Optical Flow"],
    links: { github: "https://github.com/jainutkarshh/Singnal-Jump-Detector", demo: "https://github.com/jainutkarshh/Singnal-Jump-Detector" },
    image: "/images/traffic.png"
  },
  {
    title: "Driver Drowsiness Detection",
    description: "Real-time fatigue detection system using Eye Aspect Ratio (EAR) and facial landmark tracking to ensure driver safety.",
    tech: ["Python", "OpenCV", "dlib", "Machine Learning"],
    links: { github: "https://github.com/jainutkarshh/Drowsiness-Detection", demo: "https://github.com/jainutkarshh/Drowsiness-Detection" },
    image: "/images/face.png"
  }
];

export function FeaturedProjectsSection() {
  return (
    <section id="work" className="py-24 relative w-full border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading title="Featured Work" subtitle="Selected Projects" />

        <div className="flex flex-col gap-16 md:gap-24">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="group relative"
            >
              <GlowingCard className="p-0 overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-8 min-h-[400px]">
                  {/* Project Image Area */}
                  <div className="lg:col-span-7 relative overflow-hidden bg-black/50 min-h-[250px] lg:min-h-full">
                    <div className="absolute inset-0 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-white/10">
                      <img src={project.image} alt={project.title} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="lg:col-span-5 p-8 lg:p-12 flex flex-col justify-center">
                    <div className="font-mono text-secondary text-xs tracking-widest uppercase mb-4">
                      Featured Project 0{index + 1}
                    </div>
                    <h3 className="text-3xl font-heading font-bold text-white mb-6 group-hover:text-glow-primary transition-all">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed mb-8">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tech.map((t, i) => (
                        <span key={i} className="text-xs font-mono text-white/60 bg-white/5 px-2 py-1 rounded">
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-4 mt-auto">
                      {project.links.github !== "#" ? (
                        <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                          <MagneticButton variant="outline" className="px-4 py-2 !text-xs flex items-center gap-2">
                            <GitBranch className="w-4 h-4" /> Source
                          </MagneticButton>
                        </a>
                      ) : (
                        <div className="opacity-50 cursor-not-allowed">
                          <MagneticButton variant="outline" className="px-4 py-2 !text-xs flex items-center gap-2 pointer-events-none">
                            <GitBranch className="w-4 h-4" /> Source
                          </MagneticButton>
                        </div>
                      )}

                      {project.links.demo !== "#" ? (
                        <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                          <MagneticButton variant="primary" className="px-4 py-2 !text-xs flex items-center gap-2">
                            <ExternalLink className="w-4 h-4" /> Live Demo
                          </MagneticButton>
                        </a>
                      ) : (
                        <div className="opacity-50 cursor-not-allowed">
                          <MagneticButton variant="primary" className="px-4 py-2 !text-xs flex items-center gap-2 pointer-events-none">
                            <ExternalLink className="w-4 h-4" /> Live Demo
                          </MagneticButton>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </GlowingCard>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="mt-20 flex justify-center"
        >
          <Link href="/projects">
            <MagneticButton variant="outline" className="px-8 py-4 text-sm tracking-widest flex items-center gap-3 group">
              Show Other Projects
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </MagneticButton>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
