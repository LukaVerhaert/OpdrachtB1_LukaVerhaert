"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Home() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isOverImage, setIsOverImage] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black font-sans text-zinc-300 selection:bg-white selection:text-black">
      
      {/* Spotlight Effect */}
      <div 
        className="pointer-events-none fixed inset-0 z-50 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle ${isOverImage ? '500px' : '300px'} at ${mousePos.x}px ${mousePos.y}px, 
          rgba(255,255,255,${isOverImage ? '0.12' : '0.04'}) 0%, 
          transparent 80%)`
        }}
      />

      <main className="relative z-10 grid h-full w-full grid-cols-1 md:grid-cols-12 items-center px-12 md:px-20 lg:px-24">
        
        {/* Linkerkant: De Narratieve As */}
        <div className="md:col-span-5 flex flex-col justify-center h-full max-w-lg">
          
          {/* Metadata Block - Nu leesbaar (zinc-300) */}
          <div className="mb-8 space-y-1 uppercase tracking-[0.5em] text-[9px] text-zinc-200 font-medium">
            <p>View/Finder #01 — FOMU Antwerp</p>
            <p>Luka Verhaert — 2026</p>
          </div>

          {/* Titel Block */}
          <header className="mb-8">
            <p className="text-3xl md:text-4xl italic font-serif text-zinc-300 mb-1 leading-tight">
              A Tribute to
            </p>
            <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter text-white leading-[0.85]">
              Nan Goldin
            </h1>
            
            <div className="h-[1px] w-16 bg-zinc-600 mt-8" />
          </header>

          {/* Zaaltekst Sectie - Geconsolideerd naar zinc-300 */}
          <div className="space-y-10"> 
            <div className="space-y-6">
              <p className="text-xl md:text-2xl leading-snug text-white italic font-serif max-w-sm">
                "Je staat op het punt een ruimte te betreden die eigenlijk niet voor jouw ogen bestemd is."
              </p>
              
              <div className="space-y-5 max-w-md">
                <p className="text-sm leading-relaxed text-zinc-300 font-light">
                  Geïnspireerd door de ongefilterde blik van Goldin, tonen deze beelden de onzichtbare impact van 
                  digitaal geweld binnen de LGBTQ+ gemeenschap.
                </p>
                
                <p className="text-sm leading-relaxed text-zinc-300 italic font-serif opacity-80">
                  Volg de duisternis en word een ongewenste getuige van een realiteit die meestal achter schermen verborgen blijft.
                </p>
              </div>
            </div>
            
            <div className="pt-2">
              <Button 
                asChild 
                className="group h-14 w-fit rounded-none border border-zinc-800 bg-transparent px-10 text-[10px] uppercase tracking-[0.5em] text-white transition-all duration-500 hover:bg-white hover:text-black hover:border-white"
              >
                <Link href="/fotoreeks">
                  Betreed de ruimte
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Rechterkant: Het Beeld */}
        <div 
          className="md:col-span-7 h-full flex items-center justify-end"
          onMouseEnter={() => setIsOverImage(true)}
          onMouseLeave={() => setIsOverImage(false)}
        >
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="relative w-full h-[70vh] max-w-[800px] overflow-hidden border border-zinc-900 shadow-2xl"
          >
            <Image
              src="/Hero.jpg"
              alt="Portrait"
              fill
              className="object-cover grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out scale-[1.02]"
              priority
            />
            <div className={`absolute inset-0 bg-black/40 transition-opacity duration-1000 pointer-events-none ${isOverImage ? 'opacity-0' : 'opacity-100'}`} />
          </motion.div>
        </div>

      </main>
    </div>
  );
}