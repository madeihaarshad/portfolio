import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import { techStack } from "../data/portfolio";

const tones = [
  {
    card: "bg-blue-50 border-blue-100",
    dot: "bg-blue-500",
    chip: "border-blue-200 text-blue-600",
    title: "text-blue-600",
  },
  {
    card: "bg-emerald-50 border-emerald-100",
    dot: "bg-emerald-500",
    chip: "border-emerald-200 text-emerald-700",
    title: "text-emerald-700",
  },
  {
    card: "bg-violet-50 border-violet-100",
    dot: "bg-violet-500",
    chip: "border-violet-200 text-violet-600",
    title: "text-violet-600",
  },
  {
    card: "bg-slate-100 border-slate-200",
    dot: "bg-slate-600",
    chip: "border-slate-300 text-slate-700",
    title: "text-slate-700",
  },
];

// grid span per card (desktop); adjust if you add or remove groups
const spans = [
  "",
  "lg:col-span-2",
  "",
  "",
  "",
  "lg:col-span-2",
  "md:col-span-2 lg:col-span-4",
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-24"
    >
      <SectionTitle number="02" label="Skills" title="My toolkit">
        Languages, frameworks and tools I use to design, build, test and ship.
      </SectionTitle>

      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {techStack.map((group, i) => {
          const tone = tones[i % tones.length];
          return (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: (i % 4) * 0.07 }}
              className={`rounded-3xl border p-6 transition hover:-translate-y-1 hover:shadow-lg ${tone.card} ${spans[i] ?? ""}`}
            >
              <p
                className={`flex items-center gap-2 text-xs font-bold uppercase tracking-widest ${tone.title}`}
              >
                <span className={`h-2.5 w-2.5 rounded-full ${tone.dot}`} />
                {group.title}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className={`rounded-full border bg-white px-3 py-1 text-xs font-semibold shadow-sm ${tone.chip}`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}