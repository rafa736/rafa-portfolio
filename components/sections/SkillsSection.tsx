"use client";

import { motion } from "framer-motion";
import { Monitor, Server, Database, Brain, Wrench } from "lucide-react";
import { SectionTitle, Container, Badge } from "@/components/ui/index";
import { skills } from "@/lib/skills";

// Mapping icon string ke Lucide component
const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Monitor,
  Server,
  Database,
  Brain,
  Wrench,
};

export function SkillsSection() {
  return (
    <section id="skills" className="section-padding bg-white dark:bg-[#0a0a0a]">
      <Container>
        <SectionTitle
          label="Skills"
          title="Teknologi yang saya kuasai"
          description="Stack yang saya gunakan untuk membangun berbagai proyek mulai dari web hingga machine learning."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((category, i) => {
            const Icon = iconMap[category.icon] ?? Monitor;

            return (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="group rounded-2xl border border-gray-200 bg-gray-50/50 p-5 transition-shadow hover:shadow-md dark:border-gray-700/60 dark:bg-gray-800/30 dark:hover:shadow-emerald-900/10"
              >
                {/* Card header */}
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 transition-colors group-hover:bg-emerald-500 group-hover:text-white dark:bg-emerald-900/30 dark:text-emerald-400">
                    <Icon size={18} />
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {category.category}
                  </h3>
                </div>

                {/* Skill badges */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge key={skill}>{skill}</Badge>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
