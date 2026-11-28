import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import SectionTitle from "./SectionTitle";
import { experience } from "../data/portfolio";

const education = {
  degree: "BS Software Engineering",
  school: "Bahria University, Islamabad",
  period: "2023 to Present",
  note: "Expected June 2027",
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
    <section id="experience" className="scroll-mt-8">
      <SectionTitle number="02" title="Experience and education">
        Real backend work on a healthcare platform, plus the degree behind it.
      </SectionTitle>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="overflow-hidden rounded-3xl border border-blue-100 bg-blue-50/70"
      >
        {/* work rows */}
        {experience.map((e) => (
          <div
            key={e.role}
            className="grid gap-5 border-b border-blue-100 p-6 md:grid-cols-12 md:p-8"
          >
            <div className="md:col-span-3">
              <span className="inline-block rounded-full bg-violet-600 px-3 py-1 text-xs font-semibold text-white">
                {e.duration}
              </span>
              <p className="mt-3 text-sm font-semibold text-slate-600">
                {e.employer}
              </p>
            </div>

            <div className="md:col-span-9">
              <h3 className="text-gradient pb-0.5 text-xl font-bold">{e.role}</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-700">
                {e.points.map((pt) => (
                  <li key={pt} className="flex gap-3">
                    <FaCheckCircle className="mt-0.5 shrink-0 text-emerald-500" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {e.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-blue-200 bg-white px-3 py-1 text-xs font-semibold text-blue-600"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}

        {/* education row */}
        <div className="grid gap-5 p-6 md:grid-cols-12 md:p-8">
          <div className="md:col-span-3">
            <span className="inline-block rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold text-white">
              {education.period}
            </span>
            <p className="mt-3 text-sm font-semibold text-slate-600">
              {education.note}
            </p>
          </div>

          <div className="md:col-span-9">
            <h3 className="text-gradient-navy pb-0.5 text-xl font-bold">
              {education.degree}
            </h3>
            <p className="mt-1 text-sm text-slate-600">{education.school}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {education.courses.map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-emerald-200 bg-white px-3 py-1 text-xs font-semibold text-emerald-700"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}