"use client";
import { motion, useScroll, useSpring } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { AnimatedBackground } from "@/components/ui/animated-background";
import { useLanguage } from "@/components/ui/language-provider";
import { RichText } from "@/components/ui/rich-text";

const jobsMeta = [
  {
    role: "Senior Software Engineer",
    company: "Wüstenrot",
    type: "fullTime" as const,
    current: true,
    accent: "text-purple-600 dark:text-purple-400",
    border: "border-purple-500/40",
    dot: "border-purple-500 bg-purple-500",
  },
  {
    role: "Software Engineer",
    company: "Porsche Informatik",
    type: "fullTime" as const,
    current: false,
    accent: "text-yellow-600 dark:text-yellow-400",
    border: "border-yellow-500/30",
    dot: "border-yellow-500 bg-white dark:bg-black",
  },
  {
    role: "Software Engineer",
    company: "GridData",
    type: "fullTime" as const,
    current: false,
    accent: "text-blue-600 dark:text-blue-400",
    border: "border-blue-500/30",
    dot: "border-blue-500 bg-white dark:bg-black",
  },
  {
    role: "Freelance Developer",
    company: "Fiverr",
    type: "freelance" as const,
    current: false,
    accent: "text-green-600 dark:text-green-400",
    border: "border-green-500/30",
    dot: "border-green-500 bg-white dark:bg-black",
  },
];

const certs = [
  { name: "High-Performance Spring Persistence", issuer: "Vlad Mihalcea", year: "2023" },
  { name: "Spring Security Specialization", issuer: "Udemy", year: "2023" },
  { name: "Full-Stack Web Development with React", issuer: "Coursera", year: "2022" },
  { name: "Service-Oriented Architecture", issuer: "Coursera", year: "2021" },
];

const conferences = [
  { name: "KanDDDinsky", place: "Berlin", year: "2024" },
  { name: "W-JAX", place: "Munich", year: "2023" },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 75%", "end 55%"] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const { t } = useLanguage();
  const e = t.experience;

  return (
    <section id="experience" className="relative bg-white dark:bg-black py-24 px-4 overflow-hidden">
      <AnimatedBackground variant={4} />
      <div className="relative z-10 max-w-5xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <span className="text-sm font-semibold tracking-widest text-purple-600 dark:text-purple-400 uppercase">{e.label}</span>
          <h2 className="mt-2 text-4xl font-bold text-gray-900 dark:text-white">{e.title}</h2>
        </motion.div>

        <div className="relative" ref={timelineRef}>
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gray-200 dark:bg-zinc-800 hidden md:block" />
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute left-4 top-0 bottom-0 w-px origin-top bg-linear-to-b from-purple-500 via-blue-500 to-green-500 hidden md:block"
          />

          <div className="space-y-10">
            {jobsMeta.map((job, i) => {
              const j = e.jobs[i];
              return (
                <motion.div
                  key={job.company}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5 }}
                  className="relative md:pl-12"
                >
                  <div className="absolute left-2.5 top-6 hidden md:flex h-3 w-3">
                    {job.current && (
                      <span className="absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75 animate-ping" />
                    )}
                    <span className={`relative h-3 w-3 rounded-full border-2 ${job.dot}`} />
                  </div>

                  <div className={`rounded-xl border ${job.border} bg-gray-50 dark:bg-zinc-900 p-6 hover:bg-gray-100 dark:hover:bg-zinc-800/50 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-purple-500/5 transition-all duration-300`}>
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <h3 className="font-bold text-gray-900 dark:text-white text-lg">{job.role}</h3>
                        <p className={`font-semibold ${job.accent}`}>{job.company}</p>
                        <p className="text-sm text-gray-500 dark:text-zinc-500">
                          {j.location} · {j.domain}
                        </p>
                      </div>
                      <div className="text-right space-y-1">
                        <span className="block text-sm text-gray-600 dark:text-zinc-400">{j.period}</span>
                        <div className="flex justify-end gap-1.5">
                          {job.current && (
                            <span className="text-xs rounded-full border border-purple-500/40 bg-purple-500/10 px-2 py-0.5 text-purple-700 dark:text-purple-300">
                              {e.current}
                            </span>
                          )}
                          <span className="text-xs rounded-full border border-gray-300 dark:border-zinc-700 px-2 py-0.5 text-gray-500 dark:text-zinc-500">
                            {job.type === "fullTime" ? e.fullTime : e.freelance}
                          </span>
                        </div>
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {j.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-sm text-gray-600 dark:text-zinc-400">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-400 dark:bg-zinc-600" />
                          <span>
                            <RichText text={b} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mt-16"
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">{e.education}</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-xl border border-purple-500/30 bg-gray-50 dark:bg-zinc-900 p-5 sm:col-span-2">
              <p className="text-xs text-purple-600 dark:text-purple-400 uppercase tracking-widest mb-1">{e.university}</p>
              <p className="font-semibold text-gray-900 dark:text-white">{e.degree}</p>
              <p className="text-sm text-gray-600 dark:text-zinc-400">{e.school}</p>
            </div>
            {certs.map((c) => (
              <div key={c.name} className="rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-900 p-5 hover:border-purple-500/40 transition-colors duration-300">
                <p className="text-xs text-purple-600 dark:text-purple-400 uppercase tracking-widest mb-1">{c.issuer} · {c.year}</p>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{c.name}</p>
              </div>
            ))}
            {conferences.map((c) => (
              <div key={c.name} className="rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-900 p-5 hover:border-purple-500/40 transition-colors duration-300">
                <p className="text-xs text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-1">{e.conference} · {c.place} · {c.year}</p>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{c.name}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
