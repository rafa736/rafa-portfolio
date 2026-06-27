"use client";

import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Instagram, MessageCircle, ArrowUpRight } from "lucide-react";
import { SectionTitle, Container } from "@/components/ui/index";

const contacts = [
  {
    label: "Email",
    value: "aakbar2@student.umrah.ac.id",
    href: "mailto:aakbar2@student.umrah.ac.id",
    icon: Mail,
    description: "Kirim email langsung",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/rafa",
    href: "https://www.linkedin.com/in/arafansya-akbar-14166835a",
    icon: Linkedin,
    description: "Terhubung secara profesional",
  },
  {
    label: "GitHub",
    value: "github.com/rafa",
    href: "https://github.com/rafa736",
    icon: Github,
    description: "Lihat repository saya",
  },
  {
    label: "Instagram",
    value: "@arfnsya__",
    href: "https://www.instagram.com/arfnsya__/",
    icon: Instagram,
    description: "Follow untuk update terbaru",
  },
  {
    label: "WhatsApp",
    value: "+62 813-7454-0721",
    href: "https://wa.me/6281374540721",
    icon: MessageCircle,
    description: "Chat langsung via WhatsApp",
  },
];

export function ContactSection() {
  return (
    <section id="contact" className="section-padding bg-gray-50/50 dark:bg-gray-900/20">
      <Container>
        <SectionTitle
          label="Contact"
          title="Mari berkolaborasi"
          description="Terbuka untuk diskusi project, peluang magang, atau sekadar bertukar ide seputar teknologi."
        />

        <div className="mx-auto max-w-2xl">
          {/* CTA card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 p-6 text-white shadow-lg shadow-emerald-500/20"
          >
            <p className="text-lg font-semibold">Punya proyek menarik?</p>
            <p className="mt-1 text-sm text-emerald-100">
              Saya senang mendengar ide-ide baru dan mencari cara untuk berkolaborasi.
            </p>
            <a
              href="mailto:aakbar2@student.umrah.ac.id"
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white/20 px-4 py-2 text-sm font-medium backdrop-blur-sm transition-colors hover:bg-white/30"
            >
              Hubungi saya
              <ArrowUpRight size={14} />
            </a>
          </motion.div>

          {/* Contact links */}
          <div className="grid gap-3 sm:grid-cols-2">
            {contacts.map((contact, i) => {
              const Icon = contact.icon;
              return (
                <motion.a
                  key={contact.label}
                  href={contact.href}
                  target={contact.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-4 transition-shadow hover:shadow-md dark:border-gray-700/60 dark:bg-gray-800/40"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
                    <Icon size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      {contact.label}
                    </p>
                    <p className="truncate text-xs text-gray-500 dark:text-gray-400">
                      {contact.value}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={14}
                    className="ml-auto shrink-0 text-gray-300 dark:text-gray-600"
                  />
                </motion.a>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
