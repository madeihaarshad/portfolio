export default function SectionTitle({ number, title, children }) {
  return (
    <div className="mb-8 border-b border-slate-200 pb-5">
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-gradient pb-1 text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">
          {title}
        </h2>
        <span className="pb-2 text-xs font-bold uppercase tracking-widest text-slate-400">
          {number}
        </span>
      </div>
      {children && (
        <p className="mt-2 max-w-xl leading-relaxed text-slate-600">{children}</p>
      )}
    </div>
  );
}