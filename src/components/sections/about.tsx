"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlowingCard } from "@/components/ui/glowing-card";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { Download } from "lucide-react";

const stats = [
  { label: "Projects Built", value: "10+" },
  { label: "Technologies", value: "15+" },
  { label: "Leadership Roles", value: "2" },
  { label: "Hackathons", value: "5+" },
];

export function AboutSection() {
  return (
    <section id="about" className="py-24 relative w-full border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading title="About" subtitle="System initialization..." />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-5 relative"
          >
            {/* Image Placeholder */}
            <div className="relative aspect-square w-full max-w-sm mx-auto">
              <div className="absolute inset-0 bg-secondary/20 blur-3xl rounded-full" />
              <div className="relative h-full w-full border border-white/10 bg-black/50 backdrop-blur-md rounded-lg overflow-hidden flex items-center justify-center group">
                <div className="absolute inset-0 bg-gradient-to-tr from-black/80 to-transparent z-10" />
                <img src="/images/profile.png" alt="Abstract Profile" className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-screen" />

                {/* Decorative UI elements */}
                <div className="absolute top-4 left-4 w-2 h-2 bg-secondary rounded-full animate-pulse z-20" />
                <div className="absolute bottom-4 right-4 text-[10px] font-mono text-white/50 z-20">SYS.ON</div>
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-7 flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="prose prose-invert max-w-none"
            >
              <p className="text-xl md:text-2xl text-foreground font-light leading-relaxed">
                I am an <span className="text-white font-medium">AI & ML undergraduate</span> specializing in building scalable backend systems, computer vision applications, and premium digital experiences.
              </p>
              <p className="text-muted-foreground mt-4 leading-relaxed">
                My approach bridges the gap between complex algorithmic problem-solving and highly polished, user-centric interfaces. I focus on developing full-stack architectures that not only perform under scale but also deliver an awe-inspiring visual impact.
              </p>
              <div className="mt-8">
                <a href="/resume.pdf" download="Utkarsh_Jain_Resume.pdf" className="inline-block">
                  <MagneticButton variant="outline" className="flex items-center gap-2">
                    <Download className="w-4 h-4" /> Download Resume
                  </MagneticButton>
                </a>
              </div>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              {stats.map((stat, index) => (
                <GlowingCard key={index} delay={0.4 + index * 0.1} className="p-6 flex flex-col items-center justify-center text-center">
                  <div className="text-3xl font-heading font-bold text-white mb-2">{stat.value}</div>
                  <div className="text-xs font-mono text-muted-foreground uppercase tracking-wider">{stat.label}</div>
                </GlowingCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
