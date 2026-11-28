export default function SectionTitle({ number, label, title, children }) {
  return (
    <div>
      <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-blue-600">
        <span>{number}</span>
        <span className="h-px w-8 bg-blue-500" />
        {label}
      </p>
      <h2 className="text-gradient mt-3 pb-1 text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">
        {title}
      </h2>
      {children && (
        <p className="mt-3 max-w-md leading-relaxed text-slate-600">{children}</p>
      )}
    </div>
  );
}