import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import { techStack } from "../data/portfolio";

const tones = [
  { label: "text-blue-600", chip: "border-blue-200 bg-blue-50 text-blue-600", dot: "bg-blue-500" },
  { label: "text-emerald-700", chip: "border-emerald-200 bg-emerald-50 text-emerald-700", dot: "bg-emerald-500" },
  { label: "text-violet-600", chip: "border-violet-200 bg-violet-50 text-violet-600", dot: "bg-violet-500" },
  { label: "text-slate-700", chip: "border-slate-300 bg-slate-100 text-slate-700", dot: "bg-slate-600" },
];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-8">
      <SectionTitle number="03" title="Skills">
        Languages, frameworks and tools I use to design, build, test and ship.
      </SectionTitle>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="divide-y divide-slate-200 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
      >
        {techStack.map((group, i) => {
          const tone = tones[i % tones.length];
          return (
            <div
              key={group.title}
              className="grid gap-3 px-6 py-5 transition hover:bg-slate-50 md:grid-cols-12 md:items-center md:px-8"
            >
              <p
                className={`flex items-center gap-2.5 text-sm font-bold md:col-span-3 ${tone.label}`}
              >
                <span className={`h-2.5 w-2.5 rounded-full ${tone.dot}`} />
                {group.title}
              </p>
              <div className="flex flex-wrap gap-2 md:col-span-9">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className={`rounded-full border px-3 py-1 text-xs font-semibold ${tone.chip}`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </motion.div>
    </section>
  );
}