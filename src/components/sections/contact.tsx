"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlowingCard } from "@/components/ui/glowing-card";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { GitBranch, Mail, Terminal, CheckCircle2, AlertCircle } from "lucide-react";
import { useState, useRef } from "react";
import emailjs from '@emailjs/browser';

export function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    setIsSubmitting(true);
    setStatus("idle");

    const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "";
    const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "";
    const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "";

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      console.warn("EmailJS credentials are not configured in .env.local");
      setIsSubmitting(false);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
      return;
    }

    emailjs
      .sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, {
        publicKey: PUBLIC_KEY,
      })
      .then(
        () => {
          setIsSubmitting(false);
          setStatus("success");
          formRef.current?.reset();
          setTimeout(() => setStatus("idle"), 5000);
        },
        (error) => {
          console.error('FAILED...', error.text);
          setIsSubmitting(false);
          setStatus("error");
          setTimeout(() => setStatus("idle"), 5000);
        },
      );
  };

  return (
    <section id="contact" className="py-24 relative w-full border-t border-white/5 overflow-hidden">
      {/* Floating particles background (CSS only) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-secondary/10 via-background to-background" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-4xl mx-auto">
          <SectionHeading title="Initiate Contact" subtitle="Let's build together" className="text-center" />

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <GlowingCard className="p-1 md:p-2">
              <div className="bg-background/90 p-8 md:p-12 rounded-md">
                <form ref={formRef} onSubmit={sendEmail} className="flex flex-col gap-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="group relative">
                      <input
                        type="text"
                        name="user_name"
                        required
                        disabled={isSubmitting}
                        className="w-full bg-transparent border-b border-white/20 px-0 py-2 text-white outline-none focus:border-cyan-400 transition-colors peer placeholder-transparent disabled:opacity-50"
                        placeholder="Name"
                        id="name"
                      />
                      <label htmlFor="name" className="absolute left-0 -top-4 text-xs font-mono text-muted-foreground transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-2 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-cyan-400">
                        // Identification [Name]
                      </label>
                    </div>
                    <div className="group relative">
                      <input
                        type="email"
                        name="user_email"
                        required
                        disabled={isSubmitting}
                        className="w-full bg-transparent border-b border-white/20 px-0 py-2 text-white outline-none focus:border-cyan-400 transition-colors peer placeholder-transparent disabled:opacity-50"
                        placeholder="Email"
                        id="email"
                      />
                      <label htmlFor="email" className="absolute left-0 -top-4 text-xs font-mono text-muted-foreground transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-2 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-cyan-400">
                        // Network Address [Email]
                      </label>
                    </div>
                  </div>

                  <div className="group relative mt-4">
                    <textarea
                      name="message"
                      required
                      disabled={isSubmitting}
                      rows={4}
                      className="w-full bg-transparent border-b border-white/20 px-0 py-2 text-white outline-none focus:border-cyan-400 transition-colors peer placeholder-transparent resize-none disabled:opacity-50"
                      placeholder="Message"
                      id="message"
                    />
                    <label htmlFor="message" className="absolute left-0 -top-4 text-xs font-mono text-muted-foreground transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-2 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-cyan-400">
                      // Data Payload [Message]
                    </label>
                  </div>

                  <div className="flex flex-col md:flex-row items-center justify-between gap-8 mt-8">
                    <div className="flex gap-4">
                      <a href="https://github.com/jainutkarshh" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full border border-white/10 hover:border-secondary hover:text-secondary hover:bg-secondary/10 transition-colors" title="GitHub">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                      </a>
                      <a href="https://www.linkedin.com/in/utkarsh-jain05" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full border border-white/10 hover:border-secondary hover:text-secondary hover:bg-secondary/10 transition-colors" title="LinkedIn">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                      </a>
                      <a href="https://mail.google.com/mail/?view=cm&fs=1&to=jainutkarsh1379@gmail.com" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full border border-white/10 hover:border-secondary hover:text-secondary hover:bg-secondary/10 transition-colors" title="Email">

                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                      </a>
                      <a href="https://leetcode.com/u/utkarsh_2005/" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full border border-white/10 hover:border-secondary hover:text-secondary hover:bg-secondary/10 transition-colors" title="LeetCode">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.543l3.995 3.939a.956.956 0 0 0 1.345 0 .937.937 0 0 0 0-1.332l-3.995-3.939a3.81 3.81 0 0 1-1.076-2.091 3.731 3.731 0 0 1 .521-2.316 3.659 3.659 0 0 1 1.077-1.127l3.854-4.126 5.406-5.788a.956.956 0 0 1 1.345 0 .937.937 0 0 1 0 1.332l-5.406 5.788a.956.956 0 0 0 0 1.332.937.937 0 0 0 1.345 0l5.406-5.788a2.868 2.868 0 0 0 0-3.996 2.924 2.924 0 0 0-2.046-.864zm-1.892 14.19a.956.956 0 0 0-.672 1.632l4.811 4.743a2.868 2.868 0 0 0 3.996 0 2.924 2.924 0 0 0 0-4.09l-4.811-4.743a.956.956 0 0 0-1.345 0 .937.937 0 0 0 0 1.332l4.811 4.743a.956.956 0 0 1 0 1.332.937.937 0 0 1-1.345 0l-4.811-4.743a.956.956 0 0 0-.672-.276z" /></svg>
                      </a>
                    </div>

                    <div className="flex items-center gap-4">
                      {status === "success" && (
                        <span className="flex items-center gap-2 text-green-400 font-mono text-xs">
                          <CheckCircle2 className="w-4 h-4" /> Transmitted
                        </span>
                      )}
                      {status === "error" && (
                        <span className="flex items-center gap-2 text-red-400 font-mono text-xs">
                          <AlertCircle className="w-4 h-4" /> Error
                        </span>
                      )}
                      <button type="submit" disabled={isSubmitting} className="group w-full md:w-auto relative inline-flex items-center justify-center bg-secondary/10 hover:bg-secondary/20 border border-secondary/50 text-white font-mono text-sm uppercase tracking-widest px-8 py-4 transition-all overflow-hidden disabled:opacity-50">
                        <div className="absolute inset-0 w-0 bg-secondary transition-all duration-[250ms] ease-out group-hover:w-full opacity-20"></div>
                        <span className="relative">{isSubmitting ? "Transmitting..." : "Transmit Data"}</span>
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </GlowingCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="w-full py-8 border-t border-white/5 bg-black">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="inline-block font-heading font-bold text-xl tracking-tighter text-white mb-4"
        >
          UTKARSH<span className="text-secondary">.</span>JAIN
        </motion.div>
        <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest">
          © {new Date().getFullYear()} // System Initialized // All Rights Reserved
        </p>
      </div>
    </footer>
  );
}
