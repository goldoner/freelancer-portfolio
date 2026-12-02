"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { CodeXml, Server, Workflow, AppWindow, Database, Cloud, ShieldCheck, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/ui/language-provider";

// Order matches t.stack.categories.
const categories = [
  { icon: CodeXml, items: ["Java 17 / 21 / 25", "TypeScript", "SQL", "Python"] },
  { icon: Server, items: ["Spring Boot 3 & 4", "Spring Security", "Spring Data JPA", "Micronaut", "REST"] },
  { icon: Workflow, items: ["Microservices", "Event-Driven", "Apache Kafka", "RabbitMQ", "DDD"] },
  { icon: AppWindow, items: ["Angular", "TypeScript", "HTML / CSS"] },
  { icon: Database, items: ["PostgreSQL", "IBM DB2", "Redis", "Elasticsearch", "Flyway"] },
  { icon: Cloud, items: ["OpenShift", "Kubernetes", "Docker", "Azure", "GitLab CI/CD", "Jenkins"] },
  { icon: ShieldCheck, items: ["OAuth2", "JWT", "JUnit", "Grafana", "Code Reviews"] },
  { icon: Sparkles, items: ["Claude Code", "Codex", "Qwen"] },
];

const core = new Set([
  "Java 17 / 21 / 25",
  "Spring Boot 3 & 4",
  "Microservices",
  "Apache Kafka",
  "Angular",
  "PostgreSQL",
  "OpenShift",
  "Kubernetes",
]);

export default function Stack() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLanguage();
  const s = t.stack;

  return (
    <section id="stack" className="bg-gray-50 dark:bg-zinc-950 py-24 px-4">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <span className="text-sm font-semibold tracking-widest text-purple-600 dark:text-purple-400 uppercase">{s.label}</span>
          <h2 className="mt-2 text-4xl font-bold text-gray-900 dark:text-white">{s.title}</h2>
          <p className="mt-4 text-gray-600 dark:text-zinc-400">{s.subtitle}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="overflow-hidden rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm"
        >
          <div className="flex items-center justify-end gap-2 border-b border-gray-200 dark:border-zinc-800 px-5 md:px-8 py-3 text-xs text-gray-500 dark:text-zinc-500">
            <span className="h-2 w-2 rounded-full bg-purple-500" />
            {s.coreLegend}
          </div>

          <div className="divide-y divide-gray-100 dark:divide-zinc-800">
            {s.categories.map((cat, i) => {
              const { icon: Icon, items } = categories[i];
              return (
                <motion.div
                  key={cat.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.06 }}
                  className="group relative grid md:grid-cols-[220px_1fr] items-center gap-3 md:gap-8 px-5 md:px-8 py-5 hover:bg-purple-500/[0.03] transition-colors duration-300"
                >
                  <span className="absolute left-0 top-0 bottom-0 w-0.5 origin-center scale-y-0 bg-purple-500 transition-transform duration-300 group-hover:scale-y-100" />

                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400 ring-1 ring-purple-500/20 transition-transform duration-300 group-hover:scale-110">
                      <Icon size={18} />
                    </span>
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{cat.label}</h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {items.map((item) => (
                      <span
                        key={item}
                        className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors duration-200 cursor-default ${
                          core.has(item)
                            ? "border-purple-500/40 bg-purple-500/10 text-purple-700 dark:text-purple-300"
                            : "border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800 text-gray-700 dark:text-zinc-300 hover:border-purple-500/40 hover:text-purple-600 dark:hover:text-purple-300"
                        }`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
