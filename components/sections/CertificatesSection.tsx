"use client";

import { motion } from "framer-motion";
import { ExternalLink, Award } from "lucide-react";
import Image from "next/image";
import { SectionTitle, Container } from "@/components/ui/index";
import { Button } from "@/components/ui/Button";
import { certificates } from "@/lib/certificates";

export function CertificatesSection() {
  return (
    <section id="certificates" className="section-padding bg-white dark:bg-[#0a0a0a]">
      <Container>
        <SectionTitle
          label="Certificates"
          title="Sertifikasi yang saya miliki"
          description="Bukti pembelajaran mandiri dan pengembangan kompetensi di luar perkuliahan."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="group overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 transition-shadow hover:shadow-md dark:border-gray-700/60 dark:bg-gray-800/30"
            >
              {/* Certificate image */}
              <div className="relative h-36 overflow-hidden bg-gradient-to-br from-emerald-50 to-gray-100 dark:from-emerald-950/20 dark:to-gray-900">
                {cert.image ? (
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <Award size={40} className="text-emerald-200 dark:text-emerald-900" />
                  </div>
                )}
              </div>

              {/* Card content */}
              <div className="p-4">
                <p className="font-semibold text-gray-900 dark:text-white line-clamp-2">
                  {cert.title}
                </p>
                <div className="mt-1 flex items-center justify-between">
                  <span className="text-sm text-emerald-600 dark:text-emerald-400">
                    {cert.issuer}
                  </span>
                  <span className="text-xs text-gray-400">{cert.date}</span>
                </div>
                {cert.url && (
                  <div className="mt-3">
                    <Button href={cert.url} target="_blank" variant="ghost" size="sm" className="w-full">
                      <ExternalLink size={13} />
                      View Certificate
                    </Button>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
