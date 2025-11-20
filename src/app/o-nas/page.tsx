'use client';

export default function ONasPage() {
    return (
        <div className="min-h-screen bg-zinc-900">
            {/* Hero Section */}
            <section className="relative py-32 px-4 bg-gradient-to-br from-zinc-800 to-zinc-900 pt-32">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-6xl md:text-8xl font-serif font-bold text-white mb-8">
                        Náš Příběh
                    </h1>
                    <div className="h-1 w-24 bg-amber-500 mx-auto mb-12"></div>
                </div>
            </section>

            {/* Story Section */}
            <section className="py-24 px-4 bg-zinc-900">
                <div className="max-w-4xl mx-auto">
                    <p className="text-xl md:text-2xl text-gray-300 leading-relaxed mb-8">
                        VŠECHNOCAFFE vzniklo z lásky k místům, která žijí po celý den. Naše cesta začala s jednoduchou myšlenkou: vytvořit prostor, kde můžete začít den s nejlepší kávou, strávit oběd s přáteli a zakončit noc s exkluzivními drinky.
                    </p>
                    <p className="text-xl md:text-2xl text-gray-300 leading-relaxed">
                        Jsme víc než jen podnik – jsme domov pro každou chvíli. Od ranní kávy přes gastronomický zážitek až po nezapomenutelné večery plné hudby a tance.
                    </p>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-24 px-4 bg-zinc-800">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-16 text-center">
                        Naše Hodnoty
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <div className="text-center">
                            <div className="w-20 h-20 bg-amber-600/20 rounded-full mx-auto mb-6 flex items-center justify-center border-2 border-amber-600/50">
                                <svg className="w-10 h-10 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-serif font-bold text-white mb-4">Kvalita</h3>
                            <p className="text-gray-400">
                                Používáme pouze ty nejlepší suroviny a ingredience pro dokonalý zážitek
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="w-20 h-20 bg-amber-600/20 rounded-full mx-auto mb-6 flex items-center justify-center border-2 border-amber-600/50">
                                <svg className="w-10 h-10 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-serif font-bold text-white mb-4">Komunita</h3>
                            <p className="text-gray-400">
                                Vytváříme prostor, kde se lidé setkávají, sdílejí a tvoří vzpomínky
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="w-20 h-20 bg-amber-600/20 rounded-full mx-auto mb-6 flex items-center justify-center border-2 border-amber-600/50">
                                <svg className="w-10 h-10 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-serif font-bold text-white mb-4">Energie</h3>
                            <p className="text-gray-400">
                                Přinášíme pozitivní energii a vášeň do všeho, co děláme
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-24 px-4 bg-zinc-900">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-8">
                        Náš Tým
                    </h2>
                    <p className="text-xl text-gray-300 leading-relaxed">
                        Za VŠECHNOCAFFE stojí tým nadšenců, kteří milují to, co dělají. Od našich šéfkuchařů přes baristy až po DJs – každý člen týmu přináší svou vášeň a zkušenosti, aby vytvořil nezapomenutelný zážitek pro naše hosty.
                    </p>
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
