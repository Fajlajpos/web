'use client';

import { useMode } from '../context/ModeContext';
import { MODES } from '../lib/types';
import { getThemeVariables } from '../lib/utils';

export default function Home() {
  const { mode } = useMode();
  const theme = getThemeVariables(mode);

  return (
    <div className={`min-h-screen transition-colors duration-700 ${mode ? theme.background : 'bg-zinc-900'}`}>
      {/* Hero Section */}
      <section className={`relative h-screen flex items-center justify-center overflow-hidden transition-all duration-700 ${!mode ? 'bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900' : ''
        } ${mode === MODES.CAFE ? 'bg-gradient-to-br from-[#F5F1E8] to-[#E8DED2]' : ''
        } ${mode === MODES.RESTAURANT ? 'bg-gradient-to-br from-amber-900/20 via-zinc-900 to-zinc-900' : ''
        } ${mode === MODES.CLUB ? 'bg-gradient-to-br from-blue-950 via-zinc-950 to-zinc-950' : ''
        }`}>

        {/* Club Dynamic Background with Equalizer Effect */}
        {mode === MODES.CLUB && (
          <>
            <div className="absolute inset-0 overflow-hidden opacity-40">
              <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl animate-pulse"></div>
              <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-400 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
              <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-cyan-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
            </div>

            {/* Geometric Lines */}
            <div className="absolute inset-0 overflow-hidden opacity-20">
              <div className="absolute top-0 left-1/4 w-1 h-full bg-gradient-to-b from-transparent via-blue-500 to-transparent animate-pulse"></div>
              <div className="absolute top-0 right-1/4 w-1 h-full bg-gradient-to-b from-transparent via-cyan-500 to-transparent animate-pulse" style={{ animationDelay: '0.5s' }}></div>
            </div>

            {/* Shimmer Effect */}
            <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(59,130,246,0.1)_50%,transparent_75%)] bg-[length:250%_250%] animate-[shimmer_8s_linear_infinite]"></div>

            {/* Animated Equalizer */}
            <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 flex gap-2 opacity-30">
              {[...Array(7)].map((_, i) => (
                <div
                  key={i}
                  className="w-3 bg-blue-500 rounded-full animate-pulse"
                  style={{
                    height: `${Math.random() * 100 + 50}px`,
                    animationDelay: `${i * 0.1}s`,
                    animationDuration: `${0.5 + Math.random() * 0.5}s`
                  }}
                ></div>
              ))}
            </div>
          </>
        )}

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <h1 className={`text-6xl md:text-8xl font-serif font-bold mb-6 leading-tight transition-colors duration-700 ${!mode ? 'text-white' : theme.foreground
            } ${mode === MODES.CLUB ? 'drop-shadow-[0_0_30px_rgba(88,166,255,0.7)] animate-pulse' : ''}`}>
            {!mode && 'VŠECHNOCAFFE'}
            {mode === MODES.CAFE && 'Kavárna'}
            {mode === MODES.RESTAURANT && 'Restaurace'}
            {mode === MODES.CLUB && 'CLUB'}
          </h1>

          <p className={`text-xl md:text-3xl mb-12 font-light max-w-3xl mx-auto italic transition-colors duration-700 ${!mode ? 'text-gray-300' : theme.accent
            }`}>
            {!mode && 'Váš prostor pro každou chvíli dne'}
            {mode === MODES.CAFE && 'Ranní káva, klid a inspirace pro váš den'}
            {mode === MODES.RESTAURANT && 'Chuť sezóny a dokonalý gastronomický zážitek'}
            {mode === MODES.CLUB && 'Puls, který vás nenechá stát'}
          </p>

          {/* Buttons only when mode is selected */}
          {mode && (
            <button className={`px-14 py-5 rounded-full text-sm md:text-lg font-bold uppercase tracking-wider transition-all duration-300 hover:scale-110 hover:shadow-2xl ${theme.button}`}>
              {mode === MODES.CAFE && 'REZERVOVAT STŮL'}
              {mode === MODES.RESTAURANT && 'REZERVOVAT STŮL'}
              {mode === MODES.CLUB && 'KOUPIT VSTUPENKU'}
            </button>
          )}
        </div>
      </section>

      {/* Mode-Specific Content Section - STRICT ISOLATION */}
      {mode === MODES.CAFE && (
        <section className="py-24 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-[#3E2723] mb-8 text-center">
              Start Your Day Right
            </h2>
            <div className="h-1 w-24 bg-[#8D6E63] mx-auto mb-12"></div>
            <p className="text-lg md:text-xl text-[#5D4037] leading-relaxed text-center max-w-3xl mx-auto">
              Začněte den s naší výběrovou kávou a čerstvým pečivem. Ideální místo pro ranní schůzky nebo klidné čtení v atmosféře plné pohody.
            </p>
          </div>
        </section>
      )}

      {mode === MODES.RESTAURANT && (
        <section className="py-24 px-4 bg-zinc-800">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-amber-500 mb-8 text-center">
              Sezónní Menu
            </h2>
            <div className="h-1 w-24 bg-amber-500 mx-auto mb-12"></div>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed text-center max-w-3xl mx-auto">
              Vychutnejte si naše sezónní menu připravené z lokálních surovin. Perfektní pro pracovní oběd i romantickou večeři.
            </p>
          </div>
        </section>
      )}

      {mode === MODES.CLUB && (
        <section className="py-24 px-4 bg-zinc-950 relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(45deg,transparent_25%,rgba(88,166,255,0.1)_50%,transparent_75%)] bg-[length:250%_250%] animate-[shimmer_8s_linear_infinite]"></div>
          </div>
          <div className="max-w-6xl mx-auto relative z-10">
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-blue-400 mb-8 text-center drop-shadow-[0_0_20px_rgba(88,166,255,0.5)]">
              Nejlepší Party ve Městě
            </h2>
            <div className="h-1 w-24 bg-blue-500 mx-auto mb-12 shadow-[0_0_10px_rgba(88,166,255,0.8)]"></div>
            <p className="text-lg md:text-xl text-cyan-300 leading-relaxed text-center max-w-3xl mx-auto">
              Exkluzivní drinky, top DJs a atmosféra, která vás pohltí až do rána. VIP prostory k dispozici.
            </p>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-black text-gray-400 py-8 px-4 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm">
            © 2025 VŠECHNOCAFFE. Všechna práva vyhrazena.
          </p>
        </div>
      </footer>
    </div>
  );
}
