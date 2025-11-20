'use client';

export default function KontaktPage() {
    return (
        <div className="min-h-screen bg-zinc-900">
            {/* Hero Section */}
            <section className="relative py-32 px-4 bg-gradient-to-br from-zinc-800 to-zinc-900 pt-32">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-6xl md:text-8xl font-serif font-bold text-white mb-8">
                        Kontakt
                    </h1>
                    <div className="h-1 w-24 bg-amber-500 mx-auto mb-12"></div>
                </div>
            </section>

            {/* Contact Info & Form Section */}
            <section className="py-24 px-4 bg-zinc-900">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                        {/* Contact Info */}
                        <div>
                            <h2 className="text-4xl font-serif font-bold text-white mb-12">
                                Kde nás najdete
                            </h2>

                            <div className="space-y-8">
                                <div>
                                    <h3 className="text-xl font-bold text-amber-500 mb-3">Adresa</h3>
                                    <p className="text-lg text-gray-300">
                                        Plzeňská 1348/95<br />
                                        Praha 5, 150 00
                                    </p>
                                </div>

                                <div>
                                    <h3 className="text-xl font-bold text-amber-500 mb-3">Telefon</h3>
                                    <p className="text-lg text-gray-300">
                                        +420 720 838 081
                                    </p>
                                </div>

                                <div>
                                    <h3 className="text-xl font-bold text-amber-500 mb-3">Email</h3>
                                    <p className="text-lg text-gray-300">
                                        info@vsechnocaffe.cz
                                    </p>
                                </div>

                                <div>
                                    <h3 className="text-xl font-bold text-amber-500 mb-3">Otevírací doba</h3>
                                    <div className="text-lg text-gray-300 space-y-2">
                                        <p><strong>Restaurace:</strong> Po - Ne: 11:00 - 23:00</p>
                                        <p><strong>Club:</strong> Čt - So: 22:00 - 05:00</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="bg-zinc-800 p-8 rounded-2xl border border-zinc-700">
                            <h2 className="text-3xl font-serif font-bold text-white mb-8">
                                Napište nám
                            </h2>

                            <form className="space-y-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                                        Jméno
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-amber-500 transition-colors"
                                        placeholder="Vaše jméno"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-amber-500 transition-colors"
                                        placeholder="vas@email.cz"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                                        Telefon
                                    </label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-amber-500 transition-colors"
                                        placeholder="+420 123 456 789"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                                        Zpráva
                                    </label>
                                    <textarea
                                        id="message"
                                        rows={5}
                                        className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-amber-500 transition-colors resize-none"
                                        placeholder="Vaše zpráva..."
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full px-8 py-4 bg-amber-600 text-white rounded-full font-bold uppercase tracking-wider hover:bg-amber-500 transition-all duration-300 hover:scale-105 shadow-lg shadow-amber-600/50"
                                >
                                    Odeslat zprávu
                                </button>
                            </form>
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
