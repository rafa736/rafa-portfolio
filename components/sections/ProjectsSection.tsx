"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";
import { SectionTitle, Container, Badge } from "@/components/ui/index";
import { Button } from "@/components/ui/Button";
import { projects } from "@/lib/projects";

export function ProjectsSection() {
  return (
    <section id="projects" className="section-padding bg-gray-50/50 dark:bg-gray-900/20">
      <Container>
        <SectionTitle
          label="Projects"
          title="Proyek yang pernah saya kerjakan"
          description="Kumpulan proyek akademik dan pribadi yang mencerminkan kemampuan teknis saya."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-lg dark:border-gray-700/60 dark:bg-gray-800/40 dark:hover:shadow-emerald-900/10"
            >
              {/* Project image */}
              <div className="relative h-44 overflow-hidden bg-gradient-to-br from-emerald-50 to-gray-100 dark:from-emerald-950/30 dark:to-gray-900">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <span className="text-4xl font-bold text-emerald-200 dark:text-emerald-900">
                      {project.title.charAt(0)}
                    </span>
                  </div>
                )}
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-emerald-600/0 transition-colors group-hover:bg-emerald-600/5" />
              </div>

              {/* Card body */}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">{project.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>

                {/* Buttons */}
                {(project.liveUrl || project.githubUrl) && (
                  <div className="mt-5 flex gap-2">
                    {project.liveUrl && (
                      <Button href={project.liveUrl} target="_blank" size="sm">
                        <ExternalLink size={14} />
                        Live Demo
                      </Button>
                    )}
                    {project.githubUrl && (
                      <Button href={project.githubUrl} target="_blank" variant="outline" size="sm">
                        <Github size={14} />
                        GitHub
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
