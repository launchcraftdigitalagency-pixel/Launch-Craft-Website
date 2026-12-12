import { ReactNode } from "react";
export default function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: ReactNode; description?: string }) {
  return <div className="max-w-2xl">
    <div className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.23em] text-[#64a4ff]"><span className="h-px w-8 bg-[#1769ff]"/>{eyebrow}</div>
    <h2 className="text-4xl font-black leading-[1.02] tracking-[-.06em] md:text-6xl">{title}</h2>
    {description && <p className="mt-6 max-w-xl text-sm leading-7 text-[#9da9bb] md:text-base">{description}</p>}
  </div>;
}
