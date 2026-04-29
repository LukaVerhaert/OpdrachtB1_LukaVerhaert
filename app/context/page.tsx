"use client";
import { motion } from "framer-motion";
import Link from "next/link";

const contextSections = [
  { id: "media", title: "Mediafeit", subtitle: "Het onderzoek van IGVM in De Morgen", path: "/context/mediafeit" },
  { id: "fotograaf", title: "De Fotograaf", subtitle: "Over Nan Goldin", path: "/context/fotograaf" },
  { id: "proces", title: "Behind the scenes", subtitle: "Proces & technische verantwoording", path: "/context/proces" },
  { id: "reflectie", title: "Reflectie", subtitle: "Mijn leerproces", path: "/context/reflectie" },
];

export default function ContextIndex() {
  return (
    <div className="min-h-screen bg-black text-zinc-300 font-sans selection:bg-white selection:text-black">
      
      {/* Header Navigatie */}
      <nav className="sticky top-0 z-50 bg-black/90 backdrop-blur-md border-b border-zinc-900 px-12 py-10 flex justify-between items-center">
        <Link href="/" className="text-white font-bold tracking-[0.5em] text-[11px] uppercase hover:opacity-70 transition-all duration-500 leading-none">
          Luka Verhaert
        </Link>
        <div className="flex gap-16 text-[11px] uppercase tracking-[0.5em] font-medium leading-none">
          <Link href="/fotoreeks" className="text-zinc-500 hover:text-white transition-colors">Fotoreeks</Link>
          <Link href="/context" className="text-white relative group">
            Context
            <span className="absolute -bottom-2 left-0 w-full h-[1px] bg-white" />
          </Link>
          <Link href="/partners" className="text-zinc-500 hover:text-white transition-colors">Partners</Link>
        </div>
      </nav>

      <main className="max-w-[1100px] mx-auto px-6 py-32">
        {/* Titel Sectie - Compacter en rustiger */}
        <header className="mb-20">
          <h1 className="text-4xl md:text-5xl font-bold text-white uppercase tracking-tight leading-none">
            Context & Verdieping
          </h1>
        </header>

        {/* Verticale Lijst met Grijze Balkjes */}
        <div className="flex flex-col gap-3">
          {contextSections.map((section, index) => (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link 
                href={section.path}
                className="group relative flex items-center justify-between p-8 md:p-10 
                           bg-zinc-900/20 border border-zinc-900/40 rounded-sm
                           hover:bg-zinc-800/30 hover:border-zinc-800 transition-all duration-500"
              >
                <div className="flex items-baseline gap-8">
                  <span className="text-[10px] font-mono text-zinc-500 group-hover:text-zinc-300 transition-colors">
                    0{index + 1}
                  </span>
                  
                  <div className="space-y-1">
                    <h2 className="text-xl md:text-2xl font-bold text-zinc-400 group-hover:text-white transition-colors duration-500 uppercase tracking-wider">
                      {section.title}
                    </h2>
                    <p className="text-xs text-zinc-500 italic font-serif group-hover:text-zinc-400 transition-colors duration-500">
                      {section.subtitle}
                    </p>
                  </div>
                </div>

                <div className="opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-500">
                   <span className="text-white text-xl font-light">→</span>
                </div>
                
                {/* Accentlijn bij hover */}
                <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-white scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-center" />
              </Link>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}