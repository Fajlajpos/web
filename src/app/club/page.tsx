'use client';

export default function ClubPage() {
    return (
        <div className="min-h-screen bg-zinc-950">
            {/* Hero Section - Dynamic Blue */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-950 via-zinc-950 to-zinc-950 pt-20">
                {/* Animated Blue Background Effects */}
                <div className="absolute inset-0 overflow-hidden opacity-40">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-400 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
                    <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-cyan-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
                </div>

                {/* Shimmer Effect */}
                <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(59,130,246,0.1)_50%,transparent_75%)] bg-[length:250%_250%] animate-[shimmer_8s_linear_infinite]"></div>

                <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
                    <h1 className="text-6xl md:text-9xl font-serif font-bold text-blue-400 mb-6 leading-tight drop-shadow-[0_0_30px_rgba(59,130,246,0.7)] animate-pulse">
                        CLUB
                    </h1>

                    <p className="text-xl md:text-3xl text-cyan-300 mb-12 font-light max-w-3xl mx-auto">
                        Nejlepší party ve městě. Puls, který vás nenechá stát.
                    </p>

                    <button className="px-16 py-6 rounded-full text-lg font-bold uppercase tracking-wider bg-blue-500 text-white hover:bg-blue-400 transition-all duration-300 hover:scale-110 shadow-2xl shadow-blue-500/50 animate-pulse">
                        KOUPIT VSTUPENKU
                    </button>
                </div>
            </section>

            {/* DJs Section */}
            <section className="py-24 px-4 bg-zinc-900 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(45deg,transparent_25%,rgba(59,130,246,0.1)_50%,transparent_75%)] bg-[length:250%_250%] animate-[shimmer_8s_linear_infinite]"></div>
                </div>

                <div className="max-w-7xl mx-auto relative z-10">
                    <h2 className="text-5xl md:text-6xl font-serif font-bold text-blue-400 mb-16 text-center drop-shadow-[0_0_20px_rgba(59,130,246,0.5)]">
                        Naši DJs
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-gradient-to-br from-blue-900/20 to-zinc-900 p-8 rounded-2xl border border-blue-500/30 hover:border-blue-500/60 transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]">
                            <div className="w-24 h-24 bg-blue-500/20 rounded-full mx-auto mb-6 flex items-center justify-center border-2 border-blue-500/50">
                                <svg className="w-12 h-12 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-white text-center mb-2">DJ NEXUS</h3>
                            <p className="text-blue-300 text-center">Pátek & Sobota</p>
                            <p className="text-gray-400 text-center mt-4">House & Techno</p>
                        </div>

                        <div className="bg-gradient-to-br from-blue-900/20 to-zinc-900 p-8 rounded-2xl border border-blue-500/30 hover:border-blue-500/60 transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]">
                            <div className="w-24 h-24 bg-blue-500/20 rounded-full mx-auto mb-6 flex items-center justify-center border-2 border-blue-500/50">
                                <svg className="w-12 h-12 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-white text-center mb-2">DJ AURORA</h3>
                            <p className="text-blue-300 text-center">Čtvrtek</p>
                            <p className="text-gray-400 text-center mt-4">Deep House & Melodic</p>
                        </div>

                        <div className="bg-gradient-to-br from-blue-900/20 to-zinc-900 p-8 rounded-2xl border border-blue-500/30 hover:border-blue-500/60 transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]">
                            <div className="w-24 h-24 bg-blue-500/20 rounded-full mx-auto mb-6 flex items-center justify-center border-2 border-blue-500/50">
                                <svg className="w-12 h-12 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-white text-center mb-2">DJ PULSE</h3>
                            <p className="text-blue-300 text-center">Středa</p>
                            <p className="text-gray-400 text-center mt-4">EDM & Progressive</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* VIP Section */}
            <section className="py-24 px-4 bg-zinc-950">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-5xl md:text-6xl font-serif font-bold text-blue-400 mb-16 text-center drop-shadow-[0_0_20px_rgba(59,130,246,0.5)]">
                        VIP Prostory
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="bg-gradient-to-br from-blue-900/10 to-zinc-900 p-12 rounded-2xl border border-blue-500/20">
                            <h3 className="text-3xl font-serif font-bold text-white mb-6">VIP Lounge</h3>
                            <p className="text-gray-300 mb-6 leading-relaxed">
                                Exkluzivní prostor s privátním barem, pohodlným sezením a osobním obsluhou. Ideální pro firemní akce nebo soukromé oslavy.
                            </p>
                            <ul className="space-y-3 text-gray-400">
                                <li className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    Kapacita až 20 osob
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    Privátní bar
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    Osobní obsluha
                                </li>
                            </ul>
                        </div>

                        <div className="bg-gradient-to-br from-blue-900/10 to-zinc-900 p-12 rounded-2xl border border-blue-500/20">
                            <h3 className="text-3xl font-serif font-bold text-white mb-6">VIP Stoly</h3>
                            <p className="text-gray-300 mb-6 leading-relaxed">
                                Prémiové stoly s výhledem na DJ pult a taneční parket. Rezervace zahrnuje láhev prémiového alkoholu a mixéry.
                            </p>
                            <ul className="space-y-3 text-gray-400">
                                <li className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    Nejlepší výhled
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    Láhev zdarma
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    Prioritní vstup
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Events Section */}
            <section className="py-24 px-4 bg-zinc-900 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
                </div>

                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <h2 className="text-4xl font-serif font-bold text-white mb-8">Otevírací doba</h2>
                    <div className="bg-gradient-to-br from-blue-900/20 to-zinc-950 p-12 rounded-2xl border border-blue-500/30 shadow-[0_0_30px_rgba(59,130,246,0.2)]">
                        <p className="text-2xl text-gray-300 mb-4">Čtvrtek - Sobota</p>
                        <p className="text-4xl font-bold text-blue-400">22:00 - 05:00</p>
                    </div>
                </div>
            </section>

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
