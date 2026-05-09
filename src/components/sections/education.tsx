"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { GraduationCap, BrainCircuit, Library, Award } from "lucide-react";

export function EducationSection() {
  return (
    <section id="education" className="py-16 md:py-24 relative w-full border-t border-white/5">
      <div className="container mx-auto px-4 md:px-12 relative z-10">
        <SectionHeading title="Education" subtitle="Academic Profile" />

        <div className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="w-full max-w-3xl"
          >
            {/* Sleek, Compact Card */}
            <div className="relative border border-white/10 bg-black/40 backdrop-blur-md rounded-xl p-6 md:p-8 hover:bg-black/60 transition-colors duration-500 group">
              
              {/* Header: Logo + Title + CGPA */}
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-white/5 pb-6 mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/80 shrink-0 group-hover:border-secondary/50 group-hover:text-secondary transition-colors">
                    <Library className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-heading font-bold text-white leading-tight mb-1">
                      Shri Ramdeobaba College of Engineering and Management
                    </h3>
                    <div className="text-xs font-mono text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                      <span>B.Tech in Computer Science</span>
                    </div>
                  </div>
                </div>
                
                {/* CGPA Badge */}
                <div className="inline-flex shrink-0 px-3 py-1 border border-secondary/30 bg-secondary/10 rounded-full font-mono text-secondary text-[10px] md:text-xs uppercase tracking-widest items-center w-fit">
                  CGPA: 8.59/10
                </div>
              </div>

              {/* Grid Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mb-6">
                <div className="flex gap-3">
                  <BrainCircuit className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest mb-1">Specialization</div>
                    <div className="text-sm md:text-base text-white/90">AI & Machine Learning</div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Award className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest mb-1">Expected Graduation</div>
                    <div className="text-sm md:text-base text-white/90">June 2027</div>
                  </div>
                </div>
              </div>

              {/* Focus Areas Footer */}
              <div className="pt-4 flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest mr-2">Focus:</span>
                {["AI", "Machine Learning", "Distributed Systems", "Backend Engineering"].map(area => (
                  <span key={area} className="px-2 py-1 text-[10px] md:text-xs bg-white/5 border border-white/10 rounded-sm text-white/70">
                    {area}
                  </span>
                ))}
              </div>
              
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
