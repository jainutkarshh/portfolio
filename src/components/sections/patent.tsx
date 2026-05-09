"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { Award, FileText } from "lucide-react";
import { MagneticButton } from "@/components/ui/magnetic-button";

export function PatentSection() {
  return (
    <section id="labs" className="py-24 relative w-full border-t border-b border-white/5 bg-background">
      {/* Subtle Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading title="Innovation" subtitle="Patents & Research" />

        <div className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full max-w-4xl"
          >
            {/* Premium Glassmorphic Card */}
            <div className="relative border border-white/10 bg-black/50 backdrop-blur-xl rounded-xl p-8 md:p-12 shadow-2xl overflow-hidden group">
              {/* Subtle ambient light from top right */}
              <div className="absolute -top-32 -right-32 w-64 h-64 bg-secondary/10 blur-[100px] rounded-full pointer-events-none transition-all duration-700 group-hover:bg-secondary/20" />
              
              <div className="flex flex-col md:flex-row gap-10 items-start">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/80 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] group-hover:text-white group-hover:border-white/20 transition-all duration-300">
                    <Award className="w-8 h-8" />
                  </div>
                </div>

                <div className="flex-1">
                  <div className="inline-block font-mono text-[10px] sm:text-xs text-muted-foreground uppercase tracking-widest border border-white/10 rounded-full px-3 py-1 mb-4 bg-white/5">
                    Published Patent
                  </div>
                  <h3 className="text-2xl md:text-3xl font-heading font-bold text-white mb-4 leading-tight group-hover:text-glow-primary transition-colors">
                    GPS-Integrated Microcontroller for Real-Time Vehicle Monitoring
                  </h3>
                  <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-8 max-w-2xl">
                    A novel hardware-software architecture designed to process high-frequency telemetry data from moving vehicles. This system ensures low-latency communication and robust real-time tracking capabilities via embedded microcontrollers, significantly optimizing fleet logistics.
                  </p>
                  
                  <div className="flex items-center gap-4">
                    <a href="https://search.ipindia.gov.in/DesignQRStatus/PDF_Viewer.aspx?AppNo=NDgxNzc3LTAwMQ==&CNo=MjI0NTgy" target="_blank" rel="noopener noreferrer">
                      <MagneticButton variant="primary" className="!px-6 !py-3 !text-xs flex items-center gap-2">
                        <FileText className="w-4 h-4" /> View Certificate
                      </MagneticButton>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
