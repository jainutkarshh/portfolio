"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlowingCard } from "@/components/ui/glowing-card";

const experiences = [
  {
    role: "Resource Manager",
    company: "SRC RCOEM",
    period: "2025 - Present",
    description: [
      "Managed logistics and handling for large-scale college fest operations.",
      "Optimized vendor costs and streamlined resource allocation for 50+ events."
    ]
  },
  {
    role: "Core Team Member",
    company: "SIH Internal Qualifier",
    period: "2025",
    description: [
      "Selected among the top teams for prototype presentation.",
      "Developed an innovative solution for real-time problem statements."
    ]
  }
];

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 relative w-full border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading title="Experience" subtitle="Professional Journey" />

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Glowing Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/20 to-transparent md:-translate-x-1/2" />

          <div className="flex flex-col gap-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative flex flex-col md:flex-row items-center justify-between ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Timeline Node */}
                <div className="absolute left-[-5px] md:left-1/2 w-3 h-3 bg-secondary rounded-full md:-translate-x-1/2 z-10 shadow-[0_0_15px_#ff0033] animate-pulse" />

                {/* Content Card */}
                <div className="w-full md:w-[45%] pl-8 md:pl-0">
                  <GlowingCard className="p-8 group hover:-translate-y-2 transition-transform duration-300">
                    <span className="font-mono text-secondary text-xs tracking-widest mb-2 block">
                      {exp.period}
                    </span>
                    <h3 className="text-xl font-heading font-bold text-white mb-1 group-hover:text-glow-primary transition-colors">
                      {exp.role}
                    </h3>
                    <h4 className="text-sm font-medium text-white/60 mb-4">
                      {exp.company}
                    </h4>
                    <ul className="space-y-2 text-muted-foreground text-sm list-none p-0 m-0">
                      {exp.description.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-secondary mt-1">▹</span> {item}
                        </li>
                      ))}
                    </ul>
                  </GlowingCard>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
