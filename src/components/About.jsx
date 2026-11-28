import { motion } from "framer-motion";
import { FaArrowDown, FaServer, FaLaptopCode, FaRobot } from "react-icons/fa";
import { profile } from "../data/portfolio";

const stats = [
  { value: "7", label: "Projects built", tone: "bg-blue-50 border-blue-100" },
  { value: "2 mo", label: "Backend internship", tone: "bg-emerald-50 border-emerald-100" },
  { value: "Jun 2027", label: "Graduating", tone: "bg-violet-50 border-violet-100" },
];

const focus = [
  {
    icon: <FaServer />,
    title: "Backend",
    text: "NestJS, Node.js and Spring Boot APIs with PostgreSQL, JWT and WebSockets.",
    tone: "bg-blue-100 text-blue-600",
  },
  {
    icon: <FaLaptopCode />,
    title: "Full-stack",
    text: "MERN apps with React, protected routes and role-based dashboards.",
    tone: "bg-emerald-100 text-emerald-700",
  },
  {
    icon: <FaRobot />,
    title: "AI and vision",
    text: "YOLOv8, MediaPipe and Hugging Face powered products in production.",
    tone: "bg-violet-100 text-violet-600",
  },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-8">
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-sm font-bold uppercase tracking-widest text-blue-600"
      >
        Hello, I’m {profile.name.split(" ")[0]}
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.1 }}
        className="text-gradient mt-4 pb-2 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl xl:text-6xl"
      >
        I build reliable backends and polished web apps.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.2 }}
        className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg"
      >
        {profile.summary}
      </motion.p>

      <motion.a
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.3 }}
        href="#projects"
        className="mt-7 inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-violet-600"
      >
        View my work <FaArrowDown className="text-xs" />
      </motion.a>

      {/* stats */}
      <div className="mt-10 grid gap-3 sm:grid-cols-3">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className={`rounded-2xl border p-5 ${s.tone}`}
          >
            <p className="text-gradient-navy pb-0.5 text-3xl font-extrabold">
              {s.value}
            </p>
            <p className="mt-1 text-xs font-semibold text-slate-600">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* what I do */}
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {focus.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-xl ${f.tone}`}
            >
              {f.icon}
            </span>
            <h3 className="text-gradient-navy mt-4 pb-0.5 text-base font-bold">
              {f.title}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              {f.text}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}