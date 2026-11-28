import { FaLink, FaGithub } from "react-icons/fa";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import { projects } from "../data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-8">
      <SectionTitle number="04" title="Selected work">
        Full-stack apps, AI systems and backends, built and deployed end to end.
      </SectionTitle>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        {projects.map((p, i) => (
          <motion.article
            key={p.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="group grid gap-5 border-b border-slate-200 p-6 transition last:border-b-0 hover:bg-blue-50/60 md:grid-cols-12 md:gap-6 md:p-8"
          >
            {/* number */}
            <div className="md:col-span-1">
              <span className="text-gradient-navy text-3xl font-extrabold opacity-60 transition group-hover:opacity-100">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>

            {/* title and description */}
            <div className="md:col-span-6">
              <h3 className="text-gradient pb-0.5 text-xl font-bold">{p.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {p.description}
              </p>
            </div>

            {/* tech and links */}
            <div className="flex flex-col gap-4 md:col-span-5">
              <div className="flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap items-center gap-3">
                {p.live && (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-violet-600"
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
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-violet-500 hover:text-violet-600"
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
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}