'use client';

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-900">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[url('/cafe-interior.jpg')] bg-cover bg-center"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-serif font-bold text-white mb-6 leading-tight">
            VŠECHNOCAFFE
          </h1>

          <p className="text-xl md:text-3xl text-gray-300 mb-12 font-light max-w-3xl mx-auto">
            Váš prostor pro každou chvíli dne
          </p>

          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <a
              href="/restaurace"
              className="px-12 py-5 rounded-full text-sm md:text-lg font-bold uppercase tracking-wider bg-amber-600 text-white hover:bg-amber-500 transition-all duration-300 hover:scale-105 shadow-lg shadow-amber-600/50"
            >
              Restaurace
            </a>
            <a
              href="/club"
              className="px-12 py-5 rounded-full text-sm md:text-lg font-bold uppercase tracking-wider bg-blue-500 text-white hover:bg-blue-400 transition-all duration-300 hover:scale-105 shadow-lg shadow-blue-500/50"
            >
              Club
            </a>
          </div>
        </div>
      </section>

      {/* Quick Info Section */}
      <section className="py-24 px-4 bg-zinc-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Restaurant Card */}
            <div className="bg-gradient-to-br from-amber-900/20 to-zinc-900 p-12 rounded-2xl border border-amber-600/20 hover:border-amber-600/40 transition-all duration-300">
              <h2 className="text-4xl font-serif font-bold text-amber-500 mb-6">Restaurace</h2>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                Sezónní menu z kvalitních surovin. Vinný lístek s pečlivě vybranými víny. Ideální pro pracovní oběd i romantickou večeři.
              </p>
              <a href="/restaurace" className="inline-block text-amber-500 hover:text-amber-400 font-medium transition-colors">
                Zjistit více →
              </a>
            </div>

            {/* Club Card */}
            <div className="bg-gradient-to-br from-blue-900/20 to-zinc-900 p-12 rounded-2xl border border-blue-500/20 hover:border-blue-500/40 transition-all duration-300">
              <h2 className="text-4xl font-serif font-bold text-blue-400 mb-6">Club</h2>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                Nejlepší párty ve městě. Top DJs, exkluzivní drinky a VIP prostory. Atmosféra, která vás pohltí až do rána.
              </p>
              <a href="/club" className="inline-block text-blue-400 hover:text-blue-300 font-medium transition-colors">
                Zjistit více →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-950 text-gray-400 py-8 px-4 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm">
            © 2025 VŠECHNOCAFFE. Všechna práva vyhrazena.
          </p>
        </div>
      </footer>
    </div>
  );
}
