"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin, Code2, Users, Lightbulb, MessageSquare, ClipboardList, Handshake } from "lucide-react";
import { SectionTitle, Container } from "@/components/ui/index";
import type { Education, Organization } from "@/types";

const education: Education[] = [
  {
    school: "SMA Negeri 1 Tanjungpinang",
    degree: "Ilmu Pengetahuan Alam (IPA)",
    year: "2019 – 2022",
    description:
      "Menyelesaikan pendidikan menengah atas dengan fokus pada ilmu pengetahuan alam. Aktif dalam kegiatan ekstrakurikuler dan kompetisi sains.",
  },
  {
    school: "Universitas Maritim Raja Ali Haji",
    degree: "S1 Teknik Informatika",
    year: "2023 – 2027 (Perkiraan)",
    description:
      "fokus pada pengembangan perangkat lunak, sistem informasi, dan teknologi terbaru. Aktif dalam proyek dan pengembangan aplikasi berbasis AI dan mobile.",
  },
];

const organizations: Organization[] = [
  {
    name: "Himpunan Mahasiswa Teknik Informatika UMRAH",
    role: "Anggota Divisi Pers & Informasi",
    year: "2024 – 2025",
    description:
      "Memimpin dan mengoordinasikan webinar teknologi bertema Creative Digital Industries secara end-to-end mulai dari rundown hingga teknis acara. Selain itu, bertanggung jawab merancang seluruh aset visual organisasi termasuk feed Instagram, banner layout, stories, dan lanyard event untuk memastikan branding yang konsisten.",
  },
];

const softSkills = [
  {
    label: "Problem Solving",
    icon: Lightbulb,
    description: "Mengurai masalah kompleks menjadi solusi yang terstruktur dan efisien.",
  },
  {
    label: "Teamwork",
    icon: Handshake,
    description: "Berkolaborasi efektif dalam tim lintas disiplin untuk mencapai tujuan bersama.",
  },
  {
    label: "Cross-Functional Communication",
    icon: MessageSquare,
    description: "Menyampaikan ide teknis secara jelas kepada tim non-teknis maupun stakeholder.",
  },
  {
    label: "Project Management",
    icon: ClipboardList,
    description: "Merencanakan, mengeksekusi, dan memantau progres proyek agar selesai tepat waktu.",
  },
];

const stats = [
  { label: "Projects", value: "6" },
  { label: "Certificates", value: "3" },
  { label: "Technologies", value: "20+" },
];

export function AboutSection() {
  return (
    <section id="about" className="section-padding bg-gray-50/50 dark:bg-gray-900/20">
      <Container>
        <SectionTitle
          label="About Me"
          title="Sedikit tentang saya"
          description="Mahasiswa informatika yang percaya bahwa teknologi bisa menjadi solusi nyata untuk masalah sehari-hari."
        />

        {/* Row 1: Deskripsi + Pendidikan */}
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Description */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-6 flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
              <MapPin size={14} className="text-emerald-500" />
              Tanjungpinang, Kepulauan Riau
            </div>

            <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-400">
              <p>
                Nama lengkap saya adalah Arafansya Akbar, seorang mahasiswa semester 6 Teknik Informatika di Universitas Maritim Raja Ali
                Haji (UMRAH) Tanjungpinang. Saya memiliki ketertarikan besar di bidang web
                development, mobile development, dan machine learning.
              </p>
              <p>
                Selama perkuliahan, saya aktif terlibat dalam berbagai proyek seperti sistem deteksi
                ikan berbasis AI, aplikasi keuangan Android, hingga model prediksi dropout
                mahasiswa menggunakan Federated Learning. Pengalaman ini membentuk kemampuan saya
                untuk membangun solusi teknologi yang berdampak nyata.
              </p>
              <p>
                Saat ini saya sedang mencari peluang magang atau kerja di bidang software
                engineering untuk terus berkembang dan berkontribusi.
              </p>
            </div>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-3 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-gray-200 bg-white p-4 text-center dark:border-gray-700/60 dark:bg-gray-800/40"
                >
                  <p className="text-2xl font-bold text-emerald-500">{stat.value}</p>
                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Timeline Pendidikan */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="mb-6 flex items-center gap-2">
              <GraduationCap size={18} className="text-emerald-500" />
              <h3 className="text-base font-semibold text-gray-900 dark:text-white">Pendidikan</h3>
            </div>

            <div className="relative space-y-0">
              <div className="absolute left-3 top-2 h-[calc(100%-16px)] w-px bg-gradient-to-b from-emerald-500 to-transparent" />
              {education.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="relative pl-10 pb-8 last:pb-0"
                >
                  <div className="absolute left-0 top-1 h-6 w-6 rounded-full border-2 border-emerald-500 bg-white dark:bg-[#0a0a0a]">
                    <div className="absolute inset-1.5 rounded-full bg-emerald-500" />
                  </div>
                  <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700/60 dark:bg-gray-800/40">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">{item.school}</p>
                        <p className="mt-0.5 flex items-center gap-1.5 text-sm text-emerald-600 dark:text-emerald-400">
                          <Code2 size={12} />
                          {item.degree}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                        {item.year}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Row 2: Organisasi */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16"
        >
          <div className="mb-6 flex items-center gap-2">
            <Users size={18} className="text-emerald-500" />
            <h3 className="text-base font-semibold text-gray-900 dark:text-white">
              Pengalaman Organisasi
            </h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {organizations.map((org, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-700/60 dark:bg-gray-800/40"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="font-semibold text-gray-900 dark:text-white">{org.name}</p>
                  <span className="shrink-0 rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                    {org.year}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                  {org.role}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                  {org.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Row 3: Soft Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16"
        >
          <div className="mb-6 flex items-center gap-2">
            <Lightbulb size={18} className="text-emerald-500" />
            <h3 className="text-base font-semibold text-gray-900 dark:text-white">Soft Skills</h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {softSkills.map((skill, i) => {
              const Icon = skill.icon;
              return (
                <motion.div
                  key={skill.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -3 }}
                  className="rounded-xl border border-gray-200 bg-white p-4 transition-shadow hover:shadow-md dark:border-gray-700/60 dark:bg-gray-800/40"
                >
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
                    <Icon size={18} />
                  </div>
                  <p className="font-semibold text-gray-900 dark:text-white">{skill.label}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-gray-500 dark:text-gray-400">
                    {skill.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}