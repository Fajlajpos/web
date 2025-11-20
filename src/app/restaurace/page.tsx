'use client';

export default function RestauracePage() {
    return (
        <div className="min-h-screen bg-zinc-900">
            {/* Hero Section */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-amber-900/20 via-zinc-900 to-zinc-900 pt-20">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-[url('/food.jpg')] bg-cover bg-center"></div>
                </div>

                <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
                    <h1 className="text-6xl md:text-8xl font-serif font-bold text-amber-500 mb-6 leading-tight">
                        Restaurace
                    </h1>

                    <p className="text-xl md:text-3xl text-gray-300 mb-12 font-light max-w-3xl mx-auto">
                        Chuť sezóny a dokonalý gastronomický zážitek
                    </p>
                </div>
            </section>

            {/* Menu Section */}
            <section className="py-24 px-4 bg-zinc-800">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-5xl md:text-6xl font-serif font-bold text-amber-500 mb-16 text-center">
                        Sezónní Menu
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="bg-zinc-900 p-8 rounded-2xl border border-amber-600/20">
                            <h3 className="text-3xl font-serif font-bold text-white mb-6">Předkrmy</h3>
                            <div className="space-y-4 text-gray-300">
                                <div className="flex justify-between items-start border-b border-zinc-700 pb-3">
                                    <div>
                                        <p className="font-medium text-white">Carpaccio z hovězího</p>
                                        <p className="text-sm text-gray-400">Parmazán, rukola, olivový olej</p>
                                    </div>
                                    <span className="text-amber-500 font-bold">280 Kč</span>
                                </div>
                                <div className="flex justify-between items-start border-b border-zinc-700 pb-3">
                                    <div>
                                        <p className="font-medium text-white">Tatarák z lososa</p>
                                        <p className="text-sm text-gray-400">Avokádo, citrusový dressing</p>
                                    </div>
                                    <span className="text-amber-500 font-bold">320 Kč</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-zinc-900 p-8 rounded-2xl border border-amber-600/20">
                            <h3 className="text-3xl font-serif font-bold text-white mb-6">Hlavní chody</h3>
                            <div className="space-y-4 text-gray-300">
                                <div className="flex justify-between items-start border-b border-zinc-700 pb-3">
                                    <div>
                                        <p className="font-medium text-white">Steak z hovězího</p>
                                        <p className="text-sm text-gray-400">Grilovaná zelenina, pepřová omáčka</p>
                                    </div>
                                    <span className="text-amber-500 font-bold">580 Kč</span>
                                </div>
                                <div className="flex justify-between items-start border-b border-zinc-700 pb-3">
                                    <div>
                                        <p className="font-medium text-white">Losos s quinoou</p>
                                        <p className="text-sm text-gray-400">Pečená zelenina, citronová omáčka</p>
                                    </div>
                                    <span className="text-amber-500 font-bold">480 Kč</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Wine List Section */}
            <section className="py-24 px-4 bg-zinc-900">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-5xl md:text-6xl font-serif font-bold text-amber-500 mb-16 text-center">
                        Vinný Lístek
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-zinc-800 p-8 rounded-2xl border border-amber-600/20">
                            <h3 className="text-2xl font-serif font-bold text-white mb-6">Bílá vína</h3>
                            <div className="space-y-3 text-gray-300">
                                <div className="flex justify-between">
                                    <span>Chardonnay</span>
                                    <span className="text-amber-500">450 Kč</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Sauvignon Blanc</span>
                                    <span className="text-amber-500">420 Kč</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Riesling</span>
                                    <span className="text-amber-500">480 Kč</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-zinc-800 p-8 rounded-2xl border border-amber-600/20">
                            <h3 className="text-2xl font-serif font-bold text-white mb-6">Červená vína</h3>
                            <div className="space-y-3 text-gray-300">
                                <div className="flex justify-between">
                                    <span>Cabernet Sauvignon</span>
                                    <span className="text-amber-500">520 Kč</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Merlot</span>
                                    <span className="text-amber-500">480 Kč</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Pinot Noir</span>
                                    <span className="text-amber-500">550 Kč</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-zinc-800 p-8 rounded-2xl border border-amber-600/20">
                            <h3 className="text-2xl font-serif font-bold text-white mb-6">Šampaňské</h3>
                            <div className="space-y-3 text-gray-300">
                                <div className="flex justify-between">
                                    <span>Moët & Chandon</span>
                                    <span className="text-amber-500">1200 Kč</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Veuve Clicquot</span>
                                    <span className="text-amber-500">1400 Kč</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Dom Pérignon</span>
                                    <span className="text-amber-500">2800 Kč</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Opening Hours */}
            <section className="py-24 px-4 bg-zinc-800">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl font-serif font-bold text-white mb-8">Otevírací doba</h2>
                    <div className="bg-zinc-900 p-12 rounded-2xl border border-amber-600/20">
                        <p className="text-2xl text-gray-300 mb-4">Pondělí - Neděle</p>
                        <p className="text-4xl font-bold text-amber-500">11:00 - 23:00</p>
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
