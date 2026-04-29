"use client";
import Link from "next/link";

export default function Reflectie() {
  return (
    <div className="min-h-screen bg-black text-zinc-200 font-sans selection:bg-white selection:text-black">
      
      {/* Navigatie */}
      <nav className="sticky top-0 z-50 bg-black/90 backdrop-blur-md border-b border-zinc-900 px-12 py-8 flex justify-between items-center">
        <Link href="/" className="text-white font-bold tracking-[0.5em] text-[11px] uppercase hover:opacity-70 transition-all duration-500 leading-none">
          Luka Verhaert
        </Link>
        <div className="flex gap-16 text-[11px] uppercase tracking-[0.5em] font-medium leading-none">
          <Link href="/fotoreeks" className="text-zinc-500 hover:text-white transition-colors">Fotoreeks</Link>
          <Link href="/context" className="text-white relative group">
            Reflectie
            <span className="absolute -bottom-2 left-0 w-full h-[1px] bg-white" />
          </Link>
          <Link href="/behind-the-scenes" className="text-zinc-500 hover:text-white transition-colors">Proces</Link>
        </div>
      </nav>

      <main className="max-w-[1100px] mx-auto px-6 py-12">
        
        <Link href="/context" className="text-[10px] uppercase tracking-[0.3em] text-zinc-500 hover:text-white transition-colors flex items-center gap-2 mb-8 font-medium">
          ← Index
        </Link>

        {/* Header Section */}
        <header className="max-w-[850px] mb-20 space-y-6">
          <div className="space-y-1">
            <p className="text-[10px] uppercase tracking-[0.5em] text-zinc-400 font-bold">A1, A2 & B2</p>
            <h1 className="text-4xl md:text-5xl font-bold text-white uppercase tracking-tight leading-none whitespace-nowrap">
              Reflectie & Analyse
            </h1>
          </div>
          <p className="text-zinc-300 text-[15px] leading-relaxed max-w-[650px] font-light italic">
            Een diepgaande terugblik op de technische realisatie, de stilistische keuzes gebaseerd op Nan Goldin en de transitie van fysieke expo naar digitale publicatie.
          </p>
        </header>

        <div className="space-y-32">
          
          {/* SECTIE 1: Techniek & Esthetiek (A1) */}
          <section className="grid grid-cols-1 md:grid-cols-12 gap-12 border-t border-zinc-900 pt-12">
            <div className="md:col-span-4 md:sticky md:top-32 h-fit">
              <p className="text-[10px] uppercase tracking-[0.4em] text-zinc-400 mb-2">Opdracht A1</p>
              <h2 className="text-white font-bold uppercase tracking-[0.2em] text-[12px] leading-relaxed">
                Fotoreeks & <br /> Nan Goldin Look
              </h2>
            </div>
            
            <div className="md:col-span-8 space-y-8 text-[16px] leading-relaxed text-zinc-300 font-light">
              <p>
                Ik ben heel tevreden met mijn fotoreeks. Wanneer we de foto’s van Nan Goldin ernaast leggen, zien we dat het is gelukt dezelfde sfeer te creëren. Om dit te bereiken werkte ik met een <span className="text-white font-medium">Nikon D300s</span>, een externe lamp en flitser. Hierdoor kon ik in het midden van de dag foto’s maken die toch getrokken leken ‘s avonds laat.
              </p>

              <div className="bg-zinc-900/40 p-6 border-l-2 border-zinc-500 italic space-y-4">
                <p className="text-zinc-200">
                  “Dit moest met een sluitertijd van minstens 1/200s, want anders ging de lens te snel open en toe om de flits te verwerken. Het diafragma schommelde tussen f/5.6 in de donkere living tot f/9 in de lichte badkamer.”
                </p>
              </div>

              <p>
                In de post-productie via <span className="text-white font-medium">Lightroom Classic</span> heb ik de korrel (grain) hoog gezet om de analoge referentiefoto’s te evenaren. Ik maakte de beelden kouder en verhoogde de geelwaarden, zodat voornamelijk het blote lichaam een &apos;vuilere&apos; kleur kreeg — een kenmerkend element uit het werk van Goldin.
              </p>

              <p>
                De link met mijn artikel over digitaal geweld is subtiel maar aanwezig. De aanwezigheid van Kevin in lingerie, de videocamera in bad en de laptop slaan de brug tussen de rauwe 90&apos;s esthetiek en de moderne thematiek van LGBTQ+ kwetsbaarheid in een digitale wereld.
              </p>
            </div>
          </section>

          {/* SECTIE 2: Sequentie & Schaal (A2) + Evaluatie */}
          <section className="grid grid-cols-1 md:grid-cols-12 gap-12 border-t border-zinc-900 pt-12">
            <div className="md:col-span-4 md:sticky md:top-32 h-fit">
              <p className="text-[10px] uppercase tracking-[0.4em] text-zinc-400 mb-2">Opdracht A2</p>
              <h2 className="text-white font-bold uppercase tracking-[0.2em] text-[12px] leading-relaxed">
                Sequentie, Schaal <br /> & Expo-opbouw
              </h2>
            </div>

            <div className="md:col-span-8 space-y-8 text-[16px] leading-relaxed text-zinc-300 font-light">
              <h3 className="text-white uppercase tracking-widest text-[11px] font-bold">De Psychologie van de Ruimte</h3>
              <p>
                De opbouw van mijn expo hangt volledig af van het opbouwen van een <span className="text-white font-medium">climax</span>. Het begint met een inleidende zaaltekst die meteen de toon zet. De zwarte muren en het gebrek aan verlichting moeten de bezoeker ongemakkelijk maken, alsof hij ergens is binnengestapt waar hij niet thuishoort.
              </p>

              <p>
                Door gaten in de muren te maken, creëer ik een voyeuristische ervaring. De bezoeker ziet telkens slechts een hint van de volgende foto. Bij het omslaan van de hoeken wordt de kijker geconfronteerd met verschillende schalen; van kleine intieme foto’s waarvoor je dichtbij moet komen, naar de confronterende <span className="text-white font-medium">Hero-foto</span> op groot formaat.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4">
                <div className="border border-zinc-800 p-5 bg-zinc-900/20">
                  <p className="text-[10px] text-zinc-400 uppercase tracking-widest mb-2 font-bold">Drager</p>
                  <p className="text-[14px] text-zinc-200 font-medium">Backlit film voor gelijkmatige belichting in een pikdonkere ruimte.</p>
                </div>
                <div className="border border-zinc-800 p-5 bg-zinc-900/20">
                  <p className="text-[10px] text-zinc-400 uppercase tracking-widest mb-2 font-bold">Typografie</p>
                  <p className="text-[14px] text-zinc-200 font-medium">Halyard Display: modern en steriel als contrast bij de rauwe beelden.</p>
                </div>
              </div>

              {/* Evaluatie specifiek voor A2 */}
              <div className="pt-8 grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-zinc-900/50 mt-8">
                <div className="space-y-3">
                  <p className="text-white font-bold uppercase text-[10px] tracking-widest border-b border-zinc-800 pb-2 italic">Sterktes</p>
                  <p className="text-[14px] text-zinc-400 font-light">
                    De gaten in de muur die de hero-foto prijsgeven en de zwarte muren versterken de voyeuristische sfeer die essentieel is voor het thema.
                  </p>
                </div>
                <div className="space-y-3">
                  <p className="text-white font-bold uppercase text-[10px] tracking-widest border-b border-zinc-800 pb-2 italic">Groeipunten</p>
                  <p className="text-[14px] text-zinc-400 font-light">
                    De mock-ups waren een uitdaging door te weinig beeldmateriaal van de specifieke FoMu lay-out, wat de ruimtelijke vertaling bemoeilijkte.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTIE 3: Online Publicatie (B2) */}
          <section className="grid grid-cols-1 md:grid-cols-12 gap-12 border-t border-zinc-900 pt-12 pb-20">
            <div className="md:col-span-4 md:sticky md:top-32 h-fit">
              <p className="text-[10px] uppercase tracking-[0.4em] text-zinc-400 mb-2">Opdracht B2</p>
              <h2 className="text-white font-bold uppercase tracking-[0.2em] text-[12px] leading-relaxed">
                Online Publicatie & <br /> Digitale Identiteit
              </h2>
            </div>

            <div className="md:col-span-8 space-y-8 text-[16px] leading-relaxed text-zinc-300 font-light">
              <p>
                Het vertalen van een fysieke expo naar een <span className="text-white font-medium">digitale publicatie</span> dwong me om na te denken over de hiërarchie van informatie. In een museum leiden de muren de bezoeker, maar op een website moet de code en de lay-out die sturing overnemen.
              </p>

              <p>
                Een cruciaal punt was de <span className="text-white font-medium">integratie van de zaalteksten</span>. In de fysieke ruimte hangen deze teksten op specifieke muren om rustpunten te creëren. Zonder deze fysieke muren moest ik de teksten zo in de flow van de website verweven dat ze de beelden niet overstemmen, maar wel de nodige context bieden op het juiste scroll-moment.
              </p>

              <div className="bg-zinc-900/40 p-6 border-l-2 border-zinc-500 italic space-y-4">
                <p className="text-zinc-200">
                  “Zonder muren om de tekst op te hangen, werd witruimte mijn belangrijkste hulpmiddel. Het vervangt de fysieke afstand tussen kunstwerk en uitleg.”
                </p>
              </div>

              <p>
                Door gebruik te maken van Next.js kon ik een structuur bouwen die aanvoelt als een redactioneel stuk. De keuze voor een pikzwarte achtergrond (`bg-black`) weerspiegelt de muren van de expo, waardoor de digitale publicatie niet aanvoelt als een losstaand object, maar als een directe verlenging van de beleving in de zaal.
              </p>
            </div>
          </section>

        </div>
        
        <div className="h-24" />
      </main>
    </div>
  );
}