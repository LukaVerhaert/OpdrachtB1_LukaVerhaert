"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const balancedPhotos = [
  { id: 1, src: "/foto1.jpg", size: "md:col-span-8 md:row-span-2", title: "The Opening" },
  { id: 2, src: "/foto2.jpg", size: "md:col-span-4 md:row-span-1", title: "Fragment I" },
  { id: 3, src: "/foto3.jpg", size: "md:col-span-4 md:row-span-1", title: "Fragment II" },
  { id: 4, src: "/foto4.jpg", size: "md:col-span-3 md:row-span-1", title: "Isolation" },
  { id: 5, src: "/foto5.jpg", size: "md:col-span-3 md:row-span-1", title: "The Noise" },
  { id: 6, src: "/foto6.jpg", size: "md:col-span-3 md:row-span-1", title: "Structure" },
  { id: 7, src: "/foto7.jpg", size: "md:col-span-3 md:row-span-1", title: "Detail" },
  { id: 8, src: "/foto8.jpg", size: "md:col-span-6 md:row-span-2", title: "Final Path" },
  { id: 9, src: "/hero.jpg",  size: "md:col-span-6 md:row-span-2", title: "Hero" },
];

export default function Fotoreeks() {
  const [selectedImage, setSelectedImage] = useState<null | typeof balancedPhotos[0]>(null);

  useEffect(() => {
    if (selectedImage) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
  }, [selectedImage]);

  return (
    <div className="min-h-screen bg-black text-zinc-400 font-sans selection:bg-white selection:text-black">
      
      {/* Header met perfecte verticale uitlijning */}
      <nav className="sticky top-0 z-50 bg-black/95 backdrop-blur-xl border-b border-zinc-900 px-12 py-8 flex justify-between items-center">
        <Link href="/" className="text-white font-bold tracking-[0.5em] text-[11px] uppercase hover:opacity-70 transition-all duration-500 leading-none">
          Luka Verhaert
        </Link>
        
        {/* Navigatie met subtiele correctie voor optische uitlijning */}
        <div className="flex gap-16 text-[11px] uppercase tracking-[0.5em] font-medium text-zinc-500 translate-y-[2px]">
          <Link href="/fotoreeks" className="text-white relative group transition-colors">
            Fotoreeks
            <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-white" />
          </Link>
          <Link href="/context" className="hover:text-white transition-colors">
            Context
          </Link>
          <Link href="/partners" className="hover:text-white transition-colors">
            Partners
          </Link>
        </div>
      </nav>

      <main className="max-w-[1200px] mx-auto px-6 py-20">
        
        <header className="max-w-3xl mb-24 space-y-12">
          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-[0.6em] text-zinc-500 font-medium">De Confrontatie</p>
            <motion.h1 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-5xl md:text-7xl font-bold text-white tracking-tighter uppercase"
            >
              Indringer
            </motion.h1>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-10"
          >
            <p className="text-lg md:text-2xl italic font-serif text-zinc-100 leading-relaxed max-w-2xl">
              "De zaklamp was slechts het begin. Hier dooft de veilige afstand en leggen we de volledige wereld bloot."
            </p>
            
            <div className="grid md:grid-cols-2 gap-10 text-sm text-zinc-300 leading-[1.8] font-light">
              <p>
                Net nog kon je zelf kiezen wat je zag. Je bleef buiten, op zoek naar kleine fragmenten 
                in het licht. Maar hier vervalt die controle. De beelden liggen nu in één keer voor je, 
                zonder filter en zonder weg te kijken.
              </p>
              <p>
                Je stapt nu echt naar binnen, in de persoonlijke wereld van het model. Alles is 
                zichtbaar geworden. Elk detail dat je passeert — een blik, een voorwerp, een aanraking — is een 
                puzzelstuk van een verhaal dat liever onzichtbaar was gebleven.
              </p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            className="h-[1px] w-16 bg-zinc-600 mt-16"
          />
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-1.5 auto-rows-[140px] md:auto-rows-[165px] bg-zinc-900 border border-zinc-900 overflow-hidden shadow-2xl">
          {balancedPhotos.map((photo) => (
            <motion.div
              key={photo.id}
              layoutId={`img-${photo.id}`}
              onClick={() => setSelectedImage(photo)}
              className={`relative overflow-hidden cursor-zoom-in group bg-black ${photo.size}`}
            >
              <Image
                src={photo.src}
                alt={photo.title}
                fill
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out scale-[1.01] group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center pointer-events-none">
                <p className="text-[9px] uppercase tracking-[0.4em] text-white font-light text-center px-4">
                  {photo.title}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <footer className="mt-40 max-w-3xl mx-auto text-center space-y-12 pb-24">
          <div className="space-y-8">
            <h2 className="text-white text-2xl uppercase tracking-[0.3em] font-semibold">Memorandum</h2>
            <div className="grid md:grid-cols-2 gap-12 text-sm text-zinc-400 leading-relaxed text-left italic">
              <p>
                Achter elk scherm schuilt een mens van vlees en bloed. De ernst in de ogen van het model 
                is geen pose, maar een weerspiegeling van de mentale druk die digitaal geweld veroorzaakt. 
                Het artikel in De Morgen herinnert ons eraan dat deze dreiging dagelijks is, rauw en vaak ongestraft.
              </p>
              <p>
                Je verlaat nu deze private sfeer, maar de kwetsbaarheid blijft bestaan. Neem het besef mee: 
                geweld hoeft niet fysiek te zijn om iemands wereld volledig kapot te maken. Deel dit verhaal 
                en laat de stem uit het artikel niet stoppen bij dit scherm.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-10 pt-12">
            <div className="h-[1px] w-20 bg-zinc-600" />
            <Link href="/" className="group flex flex-col items-center gap-4">
              <span className="text-[11px] uppercase tracking-[0.7em] text-zinc-500 group-hover:text-white transition-all duration-500">
                Sluit de reeks
              </span>
            </Link>
          </div>
        </footer>
      </main>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] bg-black/98 backdrop-blur-md flex flex-col items-center justify-center p-6 cursor-zoom-out"
          >
            <motion.div layoutId={`img-${selectedImage.id}`} className="relative w-full h-[80vh] max-w-5xl">
              <Image src={selectedImage.src} alt={selectedImage.title} fill className="object-contain" priority />
            </motion.div>
            <div className="mt-8 text-center">
               <p className="text-[10px] uppercase tracking-[0.5em] text-zinc-400">
                 {selectedImage.title} — Luka Verhaert
               </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}