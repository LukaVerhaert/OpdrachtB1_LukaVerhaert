"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

// Definieer het type voor een fase om TypeScript errors te voorkomen
interface Fase {
  titel: string;
  ondertitel: string;
  beschrijving: string;
  isScenes?: boolean;
  fotos?: string[]; // Optioneel
  scenes?: { naam: string; fotos: string[] }[]; // Optioneel
}

export default function BehindTheScenes() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const fases: Fase[] = [
    {
      titel: "01. Inspiratie & Research",
      ondertitel: "Bezoek aan het FOMU",
      beschrijving: "De eerste stappen van het project begonnen bij het analyseren van de rauwe snapshot-esthetiek tijdens de expositie.",
      fotos: ["/FOMU1.jpeg", "/FOMU2.jpeg"],
    },
    {
      titel: "02. Techniek",
      ondertitel: "Camera Test-shots",
      beschrijving: "Experimenteren met harde flits en korrel om de juiste 'Goldin-look' te vangen voordat de echte shoots begonnen.",
      fotos: ["/test1.jpg", "/test2.jpeg", "/test3.jpg"],
    },
    {
      titel: "03. De Productie",
      ondertitel: "Vier Scenes",
      beschrijving: "Het vastleggen van de gekozen verhalen. Elke scene focust op een ander aspect van kwetsbaarheid en identiteit.",
      isScenes: true,
      scenes: [
        { naam: "Scene I", fotos: ["/scene11.jpg", "/scene12.jpg", "/scene13.jpg"] },
        { naam: "Scene II", fotos: ["/scene21.jpg", "/scene22.jpg", "/scene23.jpg"] },
        { naam: "Scene III", fotos: ["/scene31.jpg", "/scene32.jpg", "/scene33.jpg"] },
        { naam: "Scene IV", fotos: ["/scene41.jpg", "/scene42.jpg", "/scene43.jpg"] },
      ]
    },
    {
      titel: "04. Post-Productie",
      ondertitel: "Adobe Lightroom",
      beschrijving: "De laatste hand aan de kleurgradatie en textuur om de analoge sfeer te versterken.",
      fotos: ["/bewerking1.jpeg", "/bewerking2.jpeg"],
    }
  ];

  return (
    <div className="min-h-screen bg-black text-zinc-300 font-sans selection:bg-white selection:text-black">
      
      {/* Lightbox Overlay */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12 cursor-zoom-out"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative w-full h-full">
            <Image 
              src={selectedImage} 
              alt="Vergroting" 
              fill 
              className="object-contain"
              priority
            />
          </div>
          <button className="absolute top-10 right-10 text-white text-[10px] uppercase tracking-[0.5em] font-bold">
            Sluiten [×]
          </button>
        </div>
      )}

      {/* Navigatie */}
      <nav className="sticky top-0 z-50 bg-black/90 backdrop-blur-md border-b border-zinc-900 px-12 py-8 flex justify-between items-center">
        <Link href="/" className="text-white font-bold tracking-[0.5em] text-[11px] uppercase hover:opacity-70 transition-all duration-500">
          Luka Verhaert
        </Link>
        <div className="flex gap-16 text-[11px] uppercase tracking-[0.5em] font-medium">
          <Link href="/fotoreeks" className="text-zinc-500 hover:text-white transition-colors">Fotoreeks</Link>
          <Link href="/context" className="text-white relative group">
            Context
            <span className="absolute -bottom-2 left-0 w-full h-[1px] bg-white" />
          </Link>
          <Link href="/partners" className="text-zinc-500 hover:text-white transition-colors">Partners</Link>
        </div>
      </nav>

      <main className="max-w-[1100px] mx-auto px-6 py-12">
        
        <Link href="/context" className="text-[10px] uppercase tracking-[0.3em] text-zinc-600 hover:text-white transition-colors flex items-center gap-2 mb-8 font-medium">
          ← Index
        </Link>

        <header className="max-w-[850px] mb-16 space-y-4">
          <div className="space-y-1">
            <p className="text-[10px] uppercase tracking-[0.5em] text-zinc-500 font-bold">Proces</p>
            <h1 className="text-4xl md:text-5xl font-bold text-white uppercase tracking-tight leading-none whitespace-nowrap">
              Behind The Scenes
            </h1>
          </div>
          <p className="text-zinc-400 text-[14px] leading-relaxed max-w-[650px] font-light italic">
            Hieronder zijn foto&apos;s te zien van mijn fotografisch proces, waarin ik me heb gefocust op de vertaling van mijn artikel naar beeld en de rauwe, ongefilterde stijl van Nan Goldin.
          </p>
        </header>

        <div className="space-y-24">
          {fases.map((fase, i) => (
            <section key={i} className="space-y-10">
              <div className="max-w-[850px] border-t border-zinc-900 pt-8">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  <div className="md:col-span-4">
                    <p className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 mb-1">{fase.titel}</p>
                    <h2 className="text-white font-bold uppercase tracking-[0.2em] text-[11px]">{fase.ondertitel}</h2>
                  </div>
                  <div className="md:col-span-8">
                    <p className="text-[15px] text-zinc-400 leading-relaxed font-light italic">
                      {fase.beschrijving}
                    </p>
                  </div>
                </div>
              </div>

              <div className="w-full">
                {!fase.isScenes ? (
                  /* Fix: Gebruik fase.fotos?.length en een fallback naar 0 */
                  <div className={`grid gap-4 ${(fase.fotos?.length || 0) === 2 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 md:grid-cols-3'}`}>
                    {/* Fix: Gebruik fase.fotos?.map */}
                    {fase.fotos?.map((foto, idx) => (
                      <div 
                        key={idx} 
                        className="relative aspect-[3/2] bg-zinc-900 border border-zinc-900/50 cursor-zoom-in overflow-hidden group"
                        onClick={() => setSelectedImage(foto)}
                      >
                        <Image src={foto} alt="BTS" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-20">
                    {/* Fix: Gebruik fase.scenes?.map */}
                    {fase.scenes?.map((scene, idx) => (
                      <div key={idx} className="space-y-5">
                        <div className="flex items-center gap-4">
                          <span className="h-[1px] w-8 bg-zinc-500"></span>
                          <h3 className="text-[10px] uppercase tracking-[0.5em] text-white font-bold">{scene.naam}</h3>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-auto md:h-[500px]">
                          <div 
                            className="md:col-span-2 relative h-[300px] md:h-full bg-zinc-900 border border-zinc-900/50 cursor-zoom-in overflow-hidden group"
                            onClick={() => setSelectedImage(scene.fotos[0])}
                          >
                            <Image src={scene.fotos[0]} alt={scene.naam} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                          </div>
                          
                          <div className="grid grid-rows-2 gap-4 h-[400px] md:h-full">
                            <div 
                              className="relative bg-zinc-900 border border-zinc-900/50 cursor-zoom-in overflow-hidden group"
                              onClick={() => setSelectedImage(scene.fotos[1])}
                            >
                              <Image src={scene.fotos[1]} alt={scene.naam} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                            </div>
                            <div 
                              className="relative bg-zinc-900 border border-zinc-900/50 cursor-zoom-in overflow-hidden group"
                              onClick={() => setSelectedImage(scene.fotos[2])}
                            >
                              <Image src={scene.fotos[2]} alt={scene.naam} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          ))}
        </div>
        
        <div className="h-24" />
      </main>
    </div>
  );
}