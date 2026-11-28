import { motion } from "framer-motion";
import { FaRegEnvelope, FaLinkedinIn, FaGithub, FaDownload } from "react-icons/fa";
import { profile } from "../data/portfolio";

const iconBtn =
  "inline-flex h-12 w-12 items-center justify-center rounded-full border border-violet-200 bg-white text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:text-violet-600 hover:shadow-md";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-[2rem] border border-violet-200 bg-gradient-to-br from-violet-100 via-violet-50 to-blue-100 p-8 md:p-14"
      >
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-emerald-200/60 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-blue-200/60 blur-3xl" />

        <div className="relative">
          <p className="text-xs font-bold uppercase tracking-widest text-violet-600">
            05 / Contact
          </p>
          <h2 className="text-gradient mt-4 pb-1 text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
            Let’s build something together
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-slate-600">
            {profile.availability}
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="text-gradient-navy mt-8 inline-flex items-center gap-3 break-all pb-1 text-xl font-extrabold transition hover:opacity-80 md:text-3xl"
          >
            <FaRegEnvelope className="shrink-0 text-violet-500" />
            {profile.email}
          </a>

          <div className="mt-8 flex items-center gap-3">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className={iconBtn}
            >
              <FaLinkedinIn />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className={iconBtn}
            >
              <FaGithub />
            </a>
            <a
              href={profile.resume}
              download
              aria-label="Download résumé"
              className={iconBtn}
            >
              <FaDownload />
            </a>
          </div>
        </div>
      </motion.div>

      <p className="mt-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {profile.name}. Built with React, Tailwind
        CSS and Framer Motion.
      </p>
    </section>
  );
}