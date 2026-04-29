"use client";
import Link from "next/link";
import Image from "next/image";

export default function Partners() {
  const partners = [
    {
      name: "FOMU",
      image: "/fomu.jpg",
      description: "Fotomuseum Antwerpen — Initiator van de opdracht en inspiratiebron voor de museale vertaling van dit project.",
      link: "https://fomu.be"
    },
    {
      name: "KNACK",
      image: "/knack.jpg",
      description: "Mediapartner — Ondersteunt de redactionele verdieping en de journalistieke context van de digitale publicatie.",
      link: "https://knack.be"
    },
    {
      name: "Stad Antwerpen",
      image: "/antwerpen.jpg",
      description: "Structurele partner — Maakt lokaal talent en culturele verhalen zichtbaar binnen de stadsgrenzen.",
      link: "https://antwerpen.be"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-zinc-200 font-sans selection:bg-white selection:text-black">
      
      {/* Navigatie */}
      <nav className="sticky top-0 z-50 bg-black/90 backdrop-blur-md border-b border-zinc-900 px-12 py-8 flex justify-between items-center">
        <Link href="/" className="text-white font-bold tracking-[0.5em] text-[11px] uppercase hover:opacity-70 transition-all duration-500 leading-none">
          Luka Verhaert
        </Link>
        <div className="flex gap-16 text-[11px] uppercase tracking-[0.5em] font-medium leading-none">
          <Link href="/fotoreeks" className="text-zinc-500 hover:text-white transition-colors">Fotoreeks</Link>
          <Link href="/context" className="text-zinc-500 hover:text-white transition-colors">Context</Link>
          <Link href="/partners" className="text-white relative group">
            Partners
            <span className="absolute -bottom-2 left-0 w-full h-[1px] bg-white" />
          </Link>
        </div>
      </nav>

      <main className="max-w-[1100px] mx-auto px-6 py-16">
        
        {/* Header */}
        <header className="max-w-[800px] mb-12 space-y-4">
          <p className="text-[10px] uppercase tracking-[0.5em] text-zinc-400 font-bold">Samenwerkingen</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white uppercase tracking-tight leading-none">
            Partners & Sponsors
          </h1>
          <p className="text-zinc-300 text-[16px] leading-relaxed max-w-[600px] font-light italic">
            Dit project kwam tot stand door de expertise en steun van partners die geloven in de kracht van visuele verhalen.
          </p>
        </header>

        {/* Partners Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-zinc-900 pt-12">
          {partners.map((partner) => (
            <div key={partner.name} className="space-y-8">
              {/* Logo Area - Zonder witte kaders */}
              <div className="relative aspect-square flex items-center justify-center overflow-hidden">
                <div className="relative w-full h-full">
                  <Image 
                    src={partner.image} 
                    alt={`Logo van ${partner.name}`}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>

              {/* Tekst bij de partner - Groter en Witter */}
              <div className="space-y-3 px-1">
                <h3 className="text-white font-bold uppercase tracking-[0.3em] text-[12px]">
                  {partner.name}
                </h3>
                <p className="text-[15px] text-zinc-200 leading-relaxed font-light">
                  {partner.description}
                </p>
                <a 
                  href={partner.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block text-[10px] uppercase tracking-[0.2em] text-zinc-400 border-b border-zinc-800 pb-1 hover:text-white hover:border-white transition-all duration-300"
                >
                  Bezoek website
                </a>
              </div>
            </div>
          ))}
        </section>

        {/* Contact Sectie */}
        <section className="mt-40 pt-16 border-t border-zinc-900 flex flex-col items-center text-center space-y-6">
          <div className="space-y-2">
            <p className="text-zinc-400 text-[11px] uppercase tracking-[0.5em] font-medium">Blijf in verbinding</p>
            <h2 className="text-white text-xl md:text-2xl font-light tracking-tight italic">
              Zit je met een vraag of wil je gewoon even sparren?
            </h2>
          </div>
          <a href="mailto:luka.verhaert@student.ap.be" className="text-white text-lg md:text-xl font-medium border-b border-white/20 pb-2 hover:border-white transition-all duration-500">
            luka.verhaert@student.ap.be
          </a>
        </section>

        <div className="h-20" />
      </main>
    </div>
  );
}