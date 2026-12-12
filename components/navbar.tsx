"use client";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
const links = [["Services", "#services"], ["Selected work", "#work"], ["Our process", "#process"], ["Contact", "#contact"]];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[.07] bg-[#080b12]/80 backdrop-blur-xl">
    <nav className="container-wide flex h-[78px] items-center justify-between">
      <a href="#" className="flex items-center gap-3" aria-label="Launch Craft home"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#1769ff] text-sm font-black tracking-tight shadow-[0_0_30px_rgba(23,105,255,.35)]">LC</span><span className="leading-none"><span className="block text-[13px] font-black tracking-[.18em]">LAUNCH CRAFT</span><span className="mt-1 block text-[9px] font-semibold tracking-[.25em] text-[#8290a6]">DIGITAL AGENCY</span></span></a>
      <div className="hidden items-center gap-8 md:flex">{links.map(([label, href]) => <a key={label} href={href} className="text-[13px] font-medium text-[#aab4c5] transition hover:text-white">{label}</a>)}<a href="#contact" className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-bold text-[#080b12] transition hover:bg-[#72b5ff]">Start a project <ArrowUpRight size={15}/></a></div>
      <button onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-full border border-white/10 md:hidden" aria-label="Toggle menu">{open ? <X size={19}/> : <Menu size={19}/>}</button>
    </nav>
    <AnimatePresence>{open && <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden border-t border-white/10 bg-[#080b12] md:hidden"><div className="container-wide flex flex-col gap-5 py-6">{links.map(([label, href]) => <a onClick={() => setOpen(false)} key={label} href={href} className="text-sm text-[#c2cada]">{label}</a>)}<a onClick={() => setOpen(false)} href="#contact" className="rounded-full bg-[#1769ff] px-5 py-3 text-center text-sm font-bold">Start a project</a></div></motion.div>}</AnimatePresence>
  </header>;
}
