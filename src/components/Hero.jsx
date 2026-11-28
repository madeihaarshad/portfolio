import {
  FaLinkedinIn,
  FaGithub,
  FaRegUser,
  FaArrowDown,
  FaDownload,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { profile } from "../data/portfolio";

const stats = [
  { value: "7", label: "Projects built" },
  { value: "2 mo", label: "Backend internship" },
  { value: "Jun 2027", label: "Graduating" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

const float = (delay) => ({
  animate: { y: [0, -8, 0] },
  transition: { duration: 3, repeat: Infinity, ease: "easeInOut", delay },
});

export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto max-w-6xl px-4 pb-16 pt-32 md:px-8 md:pb-24 md:pt-40"
    >
      <div className="grid items-center gap-14 md:grid-cols-12">
        {/* text */}
        <div className="text-center md:col-span-7 md:text-left">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="flex items-center justify-center gap-3 text-sm font-bold uppercase tracking-widest text-blue-600 md:justify-start"
          >
            <span className="h-px w-10 bg-blue-500" />
            Hi, I’m {profile.name.split(" ")[0]}
          </motion.p>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="text-gradient mt-5 pb-1 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl"
          >
            Backend &amp; full-stack developer
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-5 max-w-xl leading-relaxed text-slate-600 md:text-lg"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 md:justify-start"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-violet-600"
            >
              View my work <FaArrowDown className="text-xs" />
            </a>
            <a
              href={profile.resume}
              download
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <FaDownload className="text-xs" /> Résumé
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:text-blue-600"
            >
              <FaLinkedinIn />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:text-violet-600"
            >
              <FaGithub />
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-10 flex justify-center gap-8 md:justify-start"
          >
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={i > 0 ? "border-l border-slate-300 pl-8" : ""}
              >
                <p className="text-gradient-navy text-2xl font-extrabold">
                  {s.value}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* photo: tall arch so your face and shoulders are visible */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mx-auto w-72 sm:w-80 md:col-span-5 md:w-full md:max-w-sm"
        >
          <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-b-[2rem] rounded-t-[7rem] bg-gradient-to-b from-blue-200 to-emerald-200" />
          <div className="absolute inset-0 -translate-x-3 -translate-y-3 rounded-b-[2rem] rounded-t-[7rem] border-2 border-violet-200" />

          <div className="relative flex h-[30rem] items-center justify-center overflow-hidden rounded-b-[2rem] rounded-t-[7rem] border-4 border-white bg-white shadow-xl md:h-[36rem]">
            {profile.photo ? (
              <img
                src={profile.photo}
                alt={profile.name}
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <div className="flex flex-col items-center gap-2 text-slate-400">
                <FaRegUser className="text-4xl" />
                <span className="text-sm font-semibold">Photo placeholder</span>
              </div>
            )}
          </div>

          <motion.div
            {...float(0)}
            className="absolute -left-4 bottom-20 flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 shadow-lg md:-left-10"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            <div>
              <p className="text-gradient-olive text-xs font-bold">
                Backend Intern
              </p>
              <p className="text-[11px] text-slate-500">Sybrid Pvt. Ltd.</p>
            </div>
          </motion.div>

          <motion.div
            {...float(1.2)}
            className="absolute -right-3 top-24 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 shadow-lg md:-right-8"
          >
            <p className="text-gradient text-xs font-bold">SafeCity AI</p>
            <p className="text-[11px] text-slate-500">Deployed to production</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}