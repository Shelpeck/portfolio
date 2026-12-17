type Props = {
  eyebrow: string;
  title?: string;
  description?: string;
};

const SectionHeading = ({ eyebrow, title, description }: Props) => (
  <div className={`flex flex-col gap-3 ${title ? "mb-8" : "mb-5"}`}>
    <span className="flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-secondary">
      <span className="h-px w-6 bg-secondary/60" />
      {eyebrow}
    </span>
    {title && <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">{title}</h2>}
    {description && <p className="max-w-2xl text-base leading-relaxed text-slate-400">{description}</p>}
  </div>
);

export default SectionHeading;
