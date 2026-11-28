import { FaDownload } from "react-icons/fa";
import { profile } from "../data/portfolio";

const links = [
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-4 z-40 flex justify-center px-4">
      <nav className="flex w-full max-w-4xl items-center justify-between rounded-full border border-slate-200 bg-white/80 px-3 py-2 shadow-lg shadow-slate-900/5 backdrop-blur-md">
        <a href="#home" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
            MA
          </span>
          <span className="text-gradient-navy hidden text-sm font-bold sm:block">
            {profile.name}
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={profile.resume}
          download
          className="inline-flex items-center gap-2 rounded-full bg-violet-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-violet-500"
        >
          <FaDownload className="text-xs" /> Résumé
        </a>
      </nav>
    </header>
  );
}