import { FaLink, FaGithub } from "react-icons/fa";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import { projects } from "../data/portfolio";

const spanMap = { 1: "", 2: "lg:col-span-2", 3: "lg:col-span-3" };

export default function Projects() {
  // the first card is featured (takes 2 columns); this keeps the last row full
  const remainder = (projects.length + 1) % 3;
  const lastSpan = 1 + ((3 - remainder) % 3);

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-24"
    >
      <SectionTitle number="03" label="Projects" title="Selected work">
        Full-stack apps, AI systems and backends, built and deployed end to end.
      </SectionTitle>

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => {
          const featured = i === 0;
          const isLast = i === projects.length - 1 && !featured;
          const span = featured
            ? "md:col-span-2 lg:col-span-2"
            : isLast
            ? spanMap[lastSpan]
            : "";
          const shown = p.tech.slice(0, featured ? 8 : 4);
          const extra = p.tech.length - shown.length;

          return (
            <motion.article
              key={p.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
              className={`group relative flex flex-col overflow-hidden rounded-3xl border p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl md:p-7 ${span} ${
                featured
                  ? "border-slate-800 bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 text-white"
                  : "border-slate-200 bg-white"
              }`}
            >
              {featured && (
                <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-violet-500/30 blur-3xl" />
              )}

              <div className="relative flex items-start justify-between">
                <span
                  className={`text-4xl font-extrabold ${
                    featured ? "text-white/25" : "text-slate-200"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                {featured && (
                  <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                    Featured
                  </span>
                )}
              </div>

              <h3
                className={`relative mt-4 pb-0.5 text-xl font-bold ${
                  featured ? "text-white" : "text-gradient"
                }`}
              >
                {p.name}
              </h3>
              <p
                className={`relative mt-2 text-sm leading-relaxed ${
                  featured ? "text-slate-200" : "line-clamp-4 text-slate-600"
                }`}
              >
                {p.description}
              </p>

              <div className="relative mt-4 flex flex-wrap gap-2">
                {shown.map((t) => (
                  <span
                    key={t}
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      featured
                        ? "bg-white/15 text-white"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {t}
                  </span>
                ))}
                {extra > 0 && (
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      featured ? "text-slate-300" : "text-slate-400"
                    }`}
                  >
                    +{extra} more
                  </span>
                )}
              </div>

              <div className="relative mt-auto flex flex-wrap items-center gap-3 pt-6">
                {p.live && (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                      featured
                        ? "bg-white text-slate-900 hover:bg-blue-100"
                        : "bg-slate-900 text-white hover:bg-violet-600"
                    }`}
                  >
                    <FaLink /> Live Site{" "}
                    <FaArrowUpRightFromSquare className="text-[10px]" />
                  </a>
                )}
                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition ${
                      featured
                        ? "border-white/30 text-white hover:bg-white/10"
                        : "border-slate-300 text-slate-700 hover:border-slate-900"
                    }`}
                  >
                    <FaGithub /> GitHub
                  </a>
                )}
                {!p.live && !p.github && (
                  <span className="text-xs font-medium text-slate-400">
                    Source not public
                  </span>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}