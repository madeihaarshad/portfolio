import { motion } from "framer-motion";
import { FaBriefcase, FaGraduationCap, FaCheckCircle } from "react-icons/fa";
import SectionTitle from "./SectionTitle";
import { experience } from "../data/portfolio";

const education = {
  degree: "BS Software Engineering",
  school: "Bahria University, Islamabad",
  period: "2023 to Present · Expected June 2027",
  courses: [
    "OOP",
    "DSA",
    "DBMS",
    "Operating Systems",
    "Software Architecture",
    "Web Engineering",
    "Cloud Computing",
    "Software Quality Engineering",
    "HCI",
    "AI",
  ],
};

export default function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-24"
    >
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionTitle number="01" label="Experience" title="Where I’ve worked">
            Real backend work on a healthcare platform, plus the education
            behind it.
          </SectionTitle>
        </div>

        <div className="relative space-y-8 border-l-2 border-slate-200 pl-8 md:col-span-8">
          {/* work */}
          {experience.map((e) => (
            <motion.div
              key={e.role}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <span className="absolute -left-[2.7rem] top-7 h-5 w-5 rounded-full border-4 border-slate-50 bg-violet-500" />
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 p-6 text-white shadow-xl md:p-8">
                <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-violet-500/30 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-12 -left-8 h-44 w-44 rounded-full bg-blue-500/30 blur-3xl" />

                <div className="relative flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                      <FaBriefcase />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold">{e.role}</h3>
                      <p className="text-sm text-blue-200">{e.employer}</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                    {e.duration}
                  </span>
                </div>

                <ul className="relative mt-6 space-y-3 text-sm text-slate-100">
                  {e.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <FaCheckCircle className="mt-0.5 shrink-0 text-emerald-300" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="relative mt-6 flex flex-wrap gap-2">
                  {e.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}

          {/* education */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative"
          >
            <span className="absolute -left-[2.7rem] top-7 h-5 w-5 rounded-full border-4 border-slate-50 bg-blue-500" />
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                    <FaGraduationCap />
                  </span>
                  <div>
                    <h3 className="text-gradient-navy text-lg font-bold">
                      {education.degree}
                    </h3>
                    <p className="text-sm text-slate-500">{education.school}</p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                  {education.period}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {education.courses.map((c) => (
                  <span
                    key={c}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}