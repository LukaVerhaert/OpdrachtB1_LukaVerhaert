"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export default function Mediafeit() {
  return (
    <div className="min-h-screen bg-black text-zinc-300 font-sans selection:bg-white selection:text-black">
      
      {/* Navigatie */}
      <nav className="sticky top-0 z-50 bg-black/95 backdrop-blur-md border-b border-zinc-900 px-12 py-10 flex justify-between items-center">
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

      <main className="max-w-[750px] mx-auto px-6 py-20">
        
        {/* Subtiele Terug-link - Iets lichter grijs voor leesbaarheid */}
        <Link href="/context" className="text-[10px] uppercase tracking-[0.3em] text-zinc-500 hover:text-white transition-colors flex items-center gap-2 mb-16">
          ← Index
        </Link>

        {/* Motivatie - Wit voor leesbaarheid, maar bescheiden grootte */}
        <section className="mb-20 border-l border-zinc-700 pl-6">
          <p className="text-[9px] uppercase tracking-[0.5em] text-zinc-500 mb-4 font-bold">Selectie & Motivatie</p>
          <p className="text-[17px] leading-relaxed text-zinc-200 italic font-serif max-w-xl">
            "Ik koos dit artikel omdat het onderwerp een enorme fotografische vrijheid bood. De kern van dit project ligt bij inclusiviteit: het feit dat verscheidenheid nog vaak als een taboe wordt gezien."
          </p>
        </section>

        {/* Artikel Titel - Wit en scherp, maar niet te groot */}
        <header className="mb-12 space-y-4">
          <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-500 font-medium">De Morgen / Belga</p>
          <h1 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-[0.05em] leading-tight">
            Jongvolwassenen en LGBTQ+ personen <br className="hidden md:block" /> kwetsbaarder voor digitaal geweld
          </h1>
        </header>

        {/* De Samengevoegde Screenshots */}
        <section className="mb-12">
          <div className="flex flex-col border border-zinc-900 bg-zinc-950 overflow-hidden shadow-2xl">
            <div className="relative w-full" style={{ aspectRatio: '892/704' }}>
              <Image 
                src="/artikel1.png" 
                alt="De Morgen Deel 1" 
                fill 
                className="object-contain grayscale hover:grayscale-0 transition-all duration-1000"
                priority
              />
            </div>
            <div className="relative w-full border-t border-zinc-900/50" style={{ aspectRatio: '911/353' }}>
              <Image 
                src="/artikel2.png" 
                alt="De Morgen Deel 2" 
                fill 
                className="object-contain grayscale hover:grayscale-0 transition-all duration-1000"
              />
            </div>
          </div>

          {/* Bron-link - Contrast verhoogd */}
          <div className="mt-6 flex justify-between items-baseline">
            <p className="text-[9px] uppercase tracking-[0.3em] text-zinc-400">De Morgen</p>
            <a 
              href="https://web.belga.press/search?-modal=news&fromPortfolio=false&has_searched=true&id=cf183b4b-b6bc-4939-b82d-8adf0c92edc8&is_manual=false&modal=news&page=0&searchtext=digitaal%20geweld%20treft" 
              target="_blank" 
              className="text-[10px] uppercase tracking-[0.2em] text-zinc-300 hover:text-white border-b border-zinc-700 hover:border-white pb-1 transition-all font-medium"
            >
              Belgapress.be →
            </a>
          </div>
        </section>

        {/* Footer-tekst - Zinc-400 is beter leesbaar dan Zinc-500 op zwart */}
        <footer className="mt-24 border-t border-zinc-900 pt-12 pb-20">
          <p className="text-[13px] leading-relaxed text-zinc-400 font-light max-w-md">
            Het onderzoek van het IGVM toont aan dat twee derde van de respondenten onder druk werd gezet voor seksueel getinte beelden. Dit project materialiseert deze cijfers door de lens van verscheidenheid en de stijl van <span className="text-zinc-200">Nan Goldin</span>.
          </p>
        </footer>

      </main>
    </div>
  );
}