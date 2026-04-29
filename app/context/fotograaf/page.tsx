"use client";
import Link from "next/image";
import LinkNext from "next/link";
import Image from "next/image";

export default function Fotograaf() {
  return (
    <div className="min-h-screen bg-black text-zinc-300 font-sans selection:bg-white selection:text-black">
      
      {/* Navigatie */}
      <nav className="sticky top-0 z-50 bg-black/90 backdrop-blur-md border-b border-zinc-900 px-12 py-8 flex justify-between items-center">
        <LinkNext href="/" className="text-white font-bold tracking-[0.5em] text-[11px] uppercase hover:opacity-70 transition-all duration-500 leading-none">
          Luka Verhaert
        </LinkNext>
        <div className="flex gap-16 text-[11px] uppercase tracking-[0.5em] font-medium leading-none">
          <LinkNext href="/fotoreeks" className="text-zinc-500 hover:text-white transition-colors">Fotoreeks</LinkNext>
          <LinkNext href="/context" className="text-white relative group">
            Context
            <span className="absolute -bottom-2 left-0 w-full h-[1px] bg-white" />
          </LinkNext>
          <LinkNext href="/partners" className="text-zinc-500 hover:text-white transition-colors">Partners</LinkNext>
        </div>
      </nav>

      <main className="max-w-[1100px] mx-auto px-6 py-12">
        
        <LinkNext href="/context" className="text-[10px] uppercase tracking-[0.3em] text-zinc-500 hover:text-white transition-colors flex items-center gap-2 mb-8 font-medium">
          ← Index
        </LinkNext>

        {/* Introductie & Biografie Sectie */}
        <section className="max-w-[850px]">
          <header className="mb-16 space-y-4">
            <p className="text-[10px] uppercase tracking-[0.5em] text-zinc-400 font-bold">Inspiratie</p>
            <h1 className="text-4xl md:text-5xl font-bold text-white uppercase tracking-tight leading-none whitespace-nowrap">
              Nan Goldin
            </h1>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-stretch mb-20">
            <div className="md:col-span-7 flex flex-col justify-between space-y-6 text-[16px] leading-relaxed text-zinc-300 font-light italic">
              <p>
                Als je naar het werk van Nan Goldin kijkt, voelt het bijna alsof je ongevraagd in iemands privédagboek bladert. Goldin (1953) is geen gewone fotograaf; ze is een overlever die haar camera gebruikt om de wereld om haar heen vast te houden.
              </p>
              <p>
                Getekend door de zelfmoord van haar zus Barbara, raakte Goldin ervan overtuigd dat als ze mensen maar vaak genoeg fotografeerde, ze hen nooit echt zou verliezen. In de jaren ‘70 en ‘80 dompelde ze zich onder in de subculturen van New York, tussen de dragqueens en kunstenaars in de Lower East Side.
              </p>
              <p>
                Weg van perfecte composities, koos zij voor de <span className="text-white font-medium">&quot;snapshot&quot;</span>: korrelig, ongemakkelijk intiem en vaak overbelicht door een harde flits.
              </p>
            </div>
            
            <div className="md:col-span-5 relative min-h-[400px]">
              <div className="h-full w-full bg-zinc-900 border border-zinc-900/50 relative overflow-hidden group">
                <Image 
                  src="/Nan.jpg" 
                  alt="Portret van Nan Goldin" 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Verdieping - Grid Layout gelijk aan Reflectie */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 py-12 border-t border-zinc-900">
              <div className="space-y-4">
                <h3 className="text-white text-[11px] uppercase tracking-[0.4em] font-bold">The Ballad</h3>
                <p className="text-[15px] text-zinc-300 leading-relaxed font-light italic">
                  Haar bekendste werk, <span className="text-white font-medium">The Ballad of Sexual Dependency</span>, toont hoe liefde en geweld soms gevaarlijk dicht bij elkaar liggen. Haar eigen gezicht, bont en blauw geslagen door haar partner, werd een van de krachtigste beelden uit die reeks.
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="text-white text-[11px] uppercase tracking-[0.4em] font-bold">Het Verzet</h3>
                <p className="text-[15px] text-zinc-300 leading-relaxed font-light italic">
                  Vandaag is Goldin een symbool van verzet. Met actiegroep P.A.I.N. bond ze de strijd aan tegen de familie Sackler en hun aandeel in de opioïdencrisis, zoals te zien in de documentaire <span className="text-white font-medium">All the Beauty and the Bloodshed</span>.
                </p>
              </div>
          </div>

          <div className="py-12 border-t border-zinc-900 mb-20">
            <h3 className="text-white text-[11px] uppercase tracking-[0.5em] font-bold mb-4">Over Kinderen</h3>
            <p className="text-[15px] text-zinc-300 leading-relaxed font-light italic max-w-[700px]">
              Goldin gelooft dat kinderen het dichtst bij het goddelijke staan, maar dat de cirkel van ouderlijke fouten eindeloos blijft duren. Deze visie op de kwetsbaarheid van het onschuldige vormt een belangrijke onderstroom in haar latere reeksen.
            </p>
          </div>
        </section>

        {/* Referentiebeelden Sectie */}
        <section className="space-y-16 pt-12 border-t border-zinc-900">
          <div className="space-y-2">
            <p className="text-[10px] uppercase tracking-[0.5em] text-zinc-400 font-bold">Visuele Taal</p>
            <h2 className="text-3xl font-bold text-white uppercase tracking-tight">Referentiebeelden</h2>
          </div>

          {/* Gelijk aan de 2-foto layout van de procespagina */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-6">
              <div className="relative aspect-[3/2] bg-zinc-900 border border-zinc-900/50 overflow-hidden group">
                <Image 
                  src="/referenti1.png" 
                  alt="Roommate, New York City 1980" 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-700" 
                />
              </div>
              <div className="space-y-3">
                <h4 className="text-white font-bold uppercase tracking-[0.3em] text-[11px]">Roommate, New York 1980</h4>
                <p className="text-[14px] text-zinc-300 leading-relaxed font-light italic">
                  Deze foto is een kernonderdeel van The Ballad of Sexual Dependency. Het beeld toont een intieme vriendin in hun gedeelde leefruimte, vastgelegd op een moment dat niet bestemd lijkt voor andermans ogen.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="relative aspect-[3/2] bg-zinc-900 border border-zinc-900/50 overflow-hidden group">
                <Image 
                  src="/referentie2.png" 
                  alt="Skinhead Having Sex, London, 1978" 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-700" 
                />
              </div>
              <div className="space-y-3">
                <h4 className="text-white font-bold uppercase tracking-[0.3em] text-[11px]">Skinhead Having Sex, London 1978</h4>
                <p className="text-[14px] text-zinc-300 leading-relaxed font-light italic">
                  In Londen dompelde Goldin zich onder in lokale subculturen. Deze foto toont vrienden uit de scene waarin zij leefde: haar &apos;gekozen familie&apos;. Geen modellen, maar pure realiteit.
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="h-24" />
      </main>
    </div>
  );
}