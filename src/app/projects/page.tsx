"use client";

import { motion } from "framer-motion";
import { GlowingCard } from "@/components/ui/glowing-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { ExternalLink, GitBranch, ShieldAlert, Server, CheckCircle2, Lock } from "lucide-react";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { Footer } from "@/components/sections/contact";

export default function ProjectsPage() {
  return (
    <main className="pt-32 pb-0 min-h-screen">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-24 text-center max-w-3xl mx-auto"
        >
          <h1 className="text-4xl md:text-6xl font-heading font-bold uppercase tracking-tighter text-white mb-6">
            Project <span className="text-secondary text-glow-secondary">Archive</span>
          </h1>
          <p className="text-muted-foreground font-mono text-sm md:text-base leading-relaxed">
            // Comprehensive overview of selected production-style architectures, deep learning experiments, and backend systems.
          </p>
        </motion.div>

        <div className="flex flex-col gap-32 mb-32">
          
          {/* PROJECT 1: IDS Autoencoder */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              
              {/* Visual Side */}
              <div className="sticky top-32">
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/10 group mb-6">
                  <div className="absolute inset-0 bg-secondary/10 group-hover:bg-transparent transition-colors z-10" />
                  <img src="/images/ids_autoencoder.png" alt="IDS Autoencoder" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  
                  {/* Decorative */}
                  <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md border border-white/10 px-3 py-1 rounded text-[10px] font-mono text-cyan-400 z-20 flex items-center gap-2">
                    <ShieldAlert className="w-3 h-3" /> SYSTEM SECURE
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <GlowingCard className="p-4 text-center">
                    <div className="text-2xl font-bold text-white mb-1">90.19%</div>
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono">Detection Rate</div>
                  </GlowingCard>
                  <GlowingCard className="p-4 text-center">
                    <div className="text-2xl font-bold text-white mb-1">2.00%</div>
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono">False Positive Rate</div>
                  </GlowingCard>
                </div>
              </div>

              {/* Content Side */}
              <div>
                <div className="inline-block px-3 py-1 bg-white/5 border border-white/10 rounded-full font-mono text-[10px] uppercase tracking-widest text-secondary mb-4">
                  Machine Learning / Cybersecurity
                </div>
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6 leading-tight">
                  Improved IDS Autoencoder for Network Anomaly Detection
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  A production-style, autoencoder-based Intrusion Detection System (IDS) built on the UNSW-NB15 dataset. The project trains a deep autoencoder on normal traffic patterns and flags anomalies using reconstruction error thresholding.
                </p>

                <div className="space-y-8">
                  <div>
                    <h4 className="text-sm font-mono text-white/80 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <span className="w-4 h-[1px] bg-secondary" /> How It Works
                    </h4>
                    <ul className="space-y-3 text-sm text-muted-foreground">
                      <li className="flex items-start gap-3"><CheckCircle2 className="w-4 h-4 text-secondary mt-0.5 shrink-0" /> Trains deep autoencoder architecture (40 &rarr; 64 &rarr; 32 &rarr; 64 &rarr; 40) purely on normal network traffic.</li>
                      <li className="flex items-start gap-3"><CheckCircle2 className="w-4 h-4 text-secondary mt-0.5 shrink-0" /> Learns compressed latent patterns of legitimate behavior.</li>
                      <li className="flex items-start gap-3"><CheckCircle2 className="w-4 h-4 text-secondary mt-0.5 shrink-0" /> Computes validation reconstruction error and automatically calibrates threshold using the 98th percentile.</li>
                      <li className="flex items-start gap-3"><CheckCircle2 className="w-4 h-4 text-secondary mt-0.5 shrink-0" /> Classifies new samples as anomalies if reconstruction error exceeds the learned threshold.</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-sm font-mono text-white/80 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <span className="w-4 h-[1px] bg-secondary" /> Tech Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {["Python 3.9+", "TensorFlow/Keras", "NumPy", "Pandas", "Scikit-learn", "Joblib"].map(t => (
                        <span key={t} className="text-xs font-mono bg-white/5 border border-white/10 px-3 py-1.5 rounded text-white/70 hover:text-white transition-colors">{t}</span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/10 flex flex-wrap gap-4">
                    <a href="https://github.com/jainutkarshh/unsw-nb15-autoencoder-ids" target="_blank" rel="noopener noreferrer">
                      <MagneticButton variant="outline" className="!px-6 !py-3 flex items-center gap-2 text-sm">
                        <GitBranch className="w-4 h-4" /> View Repository
                      </MagneticButton>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          {/* PROJECT 2: Task Manager */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              
              {/* Visual Side */}
              <div className="sticky top-32 lg:order-2">
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/10 group mb-6">
                  <div className="absolute inset-0 bg-secondary/10 group-hover:bg-transparent transition-colors z-10" />
                  <img src="/images/task_manager_api.png" alt="Task Manager API" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  
                  {/* Decorative */}
                  <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md border border-white/10 px-3 py-1 rounded text-[10px] font-mono text-purple-400 z-20 flex items-center gap-2">
                    <Server className="w-3 h-3" /> API ONLINE
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <GlowingCard className="p-4 text-center">
                    <div className="text-2xl font-bold text-white mb-1"><Lock className="w-6 h-6 mx-auto mb-2 text-white/50"/></div>
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono">RBAC Security</div>
                  </GlowingCard>
                  <GlowingCard className="p-4 text-center">
                    <div className="text-2xl font-bold text-white mb-1">Docker</div>
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono">Containerized</div>
                  </GlowingCard>
                </div>
              </div>

              {/* Content Side */}
              <div className="lg:order-1">
                <div className="inline-block px-3 py-1 bg-white/5 border border-white/10 rounded-full font-mono text-[10px] uppercase tracking-widest text-secondary mb-4">
                  Full Stack / Backend Systems
                </div>
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6 leading-tight">
                  Task Manager — REST API with Authentication & RBAC
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  A production-ready, full-stack Task Manager application featuring JWT authentication, role-based access control, and complete CRUD operations. Built with a robust Node.js/Express backend and React frontend.
                </p>

                <div className="space-y-8">
                  <div>
                    <h4 className="text-sm font-mono text-white/80 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <span className="w-4 h-[1px] bg-secondary" /> Architecture Features
                    </h4>
                    <ul className="space-y-3 text-sm text-muted-foreground">
                      <li className="flex items-start gap-3"><CheckCircle2 className="w-4 h-4 text-secondary mt-0.5 shrink-0" /> <b>Security:</b> JWT stateless authentication, bcrypt hashing, Helmet.js headers, and CORS restrictions.</li>
                      <li className="flex items-start gap-3"><CheckCircle2 className="w-4 h-4 text-secondary mt-0.5 shrink-0" /> <b>RBAC:</b> Distinct User (own tasks) and Admin (global oversight) roles with database constraints.</li>
                      <li className="flex items-start gap-3"><CheckCircle2 className="w-4 h-4 text-secondary mt-0.5 shrink-0" /> <b>Scalability:</b> Stateless backend ready for horizontal scaling, structured for potential microservices extraction.</li>
                      <li className="flex items-start gap-3"><CheckCircle2 className="w-4 h-4 text-secondary mt-0.5 shrink-0" /> <b>Documentation:</b> Interactive OpenAPI 3.0 (Swagger) integration.</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-sm font-mono text-white/80 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <span className="w-4 h-[1px] bg-secondary" /> Tech Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {["Node.js", "Express.js", "PostgreSQL", "Sequelize ORM", "Docker", "React 18", "Swagger", "JWT"].map(t => (
                        <span key={t} className="text-xs font-mono bg-white/5 border border-white/10 px-3 py-1.5 rounded text-white/70 hover:text-white transition-colors">{t}</span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/10 flex flex-wrap gap-4">
                    <a href="https://github.com/jainutkarshh/Task-Manager" target="_blank" rel="noopener noreferrer">
                      <MagneticButton variant="outline" className="!px-6 !py-3 flex items-center gap-2 text-sm">
                        <GitBranch className="w-4 h-4" /> Source Code
                      </MagneticButton>
                    </a>
                    <MagneticButton variant="primary" className="!px-6 !py-3 flex items-center gap-2 text-sm">
                      <Server className="w-4 h-4" /> API Docs
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
      <Footer />
    </main>
  );
}
