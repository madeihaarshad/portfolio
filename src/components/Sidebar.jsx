import {
  FaLinkedinIn,
  FaGithub,
  FaRegEnvelope,
  FaDownload,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { profile } from "../data/portfolio";

const links = [
  { n: "01", label: "About", href: "#about" },
  { n: "02", label: "Experience", href: "#experience" },
  { n: "03", label: "Skills", href: "#skills" },
  { n: "04", label: "Projects", href: "#projects" },
  { n: "05", label: "Contact", href: "#contact" },
];

const iconBtn =
  "inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-700 transition hover:-translate-y-0.5 hover:bg-blue-100 hover:text-blue-600";

export default function Sidebar() {
  const initials = profile.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

  return (
    <aside className="lg:sticky lg:top-8 lg:w-80 lg:shrink-0 lg:self-start">
      <div className="rounded-[2rem] border border-slate-200 bg-white pb-2 shadow-xl shadow-slate-900/5">
        {/* monogram in arch frame */}
        <div className="px-7 pt-7">
          <div className="relative mx-auto h-48 w-40">
            {/* offset colour block */}
            <div className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-b-[1.5rem] rounded-t-[5rem] bg-gradient-to-b from-blue-200 to-emerald-200" />
            {/* outline */}
            <div className="absolute inset-0 -translate-x-2 -translate-y-2 rounded-b-[1.5rem] rounded-t-[5rem] border-2 border-violet-200" />

            {/* monogram */}
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative flex h-full w-full items-center justify-center rounded-b-[1.5rem] rounded-t-[5rem] border-4 border-white bg-gradient-to-br from-blue-100 via-white to-violet-100 shadow-xl"
            >
              <span className="text-gradient pb-1 text-5xl font-extrabold tracking-tight">
                {initials}
              </span>
            </motion.div>
          </div>

          {/* name */}
          <div className="mt-8 text-center">
            <h1 className="text-gradient pb-0.5 text-2xl font-extrabold tracking-tight">
              {profile.name}
            </h1>
            <p className="mt-0.5 text-sm font-medium text-slate-500">
              Backend &amp; Full-Stack Developer
            </p>
          </div>
        </div>

        {/* navigation and links */}
        <div className="p-4 pt-5">
          <nav className="flex flex-wrap justify-center gap-2 lg:flex-col lg:gap-0">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group flex items-center gap-3 rounded-xl px-3 py-1.5 text-sm font-semibold text-slate-600 transition hover:bg-blue-50 hover:text-slate-900"
              >
                <span className="text-[11px] font-bold text-blue-500 transition group-hover:text-violet-600">
                  {l.n}
                </span>
                {l.label}
              </a>
            ))}
          </nav>

          <div className="mt-3 flex items-center gap-2 border-t border-slate-200 pt-3">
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
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className={iconBtn}
            >
              <FaRegEnvelope />
            </a>
            <a
              href={profile.resume}
              download
              className="ml-auto inline-flex items-center gap-2 rounded-full bg-violet-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-violet-500"
            >
              <FaDownload /> Résumé
            </a>
          </div>
        </div>
      </div>
    </aside>
  );
}