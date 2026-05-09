"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

const categories = [
  {
    title: "Core & Languages",
    skills: ["C++", "Python", "JavaScript", "SQL", "C", "Data Structures", "OOP", "DBMS", "OS"]
  },
  {
    title: "Web Engineering",
    skills: ["React.js", "Node.js", "Express.js", "REST APIs", "JWT Auth", "OAuth", "TailwindCSS", "HTML/CSS"]
  },
  {
    title: "AI, ML & CV",
    skills: ["YOLOv8", "OpenCV", "Optical Flow", "scikit-learn", "NumPy", "Pandas", "Matplotlib", "Claude", "Antigravity", "Ollama"]
  },
  {
    title: "Data & Tools",
    skills: ["PostgreSQL", "MySQL", "SQLite", "Git", "GitHub", "VS Code"]
  }
];

export function TechStackSection() {
  return (
    <section id="stack" className="py-20 relative w-full border-t border-white/5 bg-black/50">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading title="Tech Stack" subtitle="Core competencies" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col gap-4"
            >
              <h3 className="text-lg font-heading font-bold text-white/90 border-b border-white/10 pb-3">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, sIdx) => (
                  <motion.div
                    key={sIdx}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className={cn(
                      "px-3 py-1.5 rounded-md border border-white/10 bg-white/5 backdrop-blur-md",
                      "text-xs font-mono text-white/70 transition-colors duration-300",
                      "hover:border-secondary/50 hover:text-white hover:bg-secondary/10 hover:shadow-[0_0_15px_rgba(255,0,51,0.3)]"
                    )}
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
