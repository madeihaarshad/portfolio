import { motion } from "framer-motion";
import { FaRegEnvelope, FaLinkedinIn, FaGithub, FaDownload } from "react-icons/fa";
import { profile } from "../data/portfolio";

const iconBtn =
  "inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/25 text-white transition hover:-translate-y-0.5 hover:bg-white/10";

export default function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-4 pb-10 pt-8 md:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 px-6 py-16 text-center text-white md:px-16 md:py-20"
      >
        <div className="pointer-events-none absolute -left-16 -top-16 h-72 w-72 rounded-full bg-blue-500/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-violet-500/30 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-1/3 h-56 w-56 rounded-full bg-emerald-400/20 blur-3xl" />

        <div className="relative">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-200">
            04 / Contact
          </p>
          <h2 className="text-gradient-light mx-auto mt-4 max-w-2xl pb-1 text-3xl font-extrabold tracking-tight md:text-5xl">
            Let’s build something together
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-slate-300">
            {profile.availability}
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-slate-900 shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-100"
          >
            <FaRegEnvelope /> {profile.email}
          </a>

          <div className="mt-6 flex items-center justify-center gap-3">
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