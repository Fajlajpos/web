'use client';

import Link from 'next/link';

export default function Navbar() {
    return (
        <nav className="fixed top-0 w-full z-50 bg-zinc-900/95 backdrop-blur-md shadow-lg border-b border-zinc-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Left: Logo */}
                    <div className="flex-shrink-0">
                        <Link href="/" className="group flex items-center gap-3">
                            <div className="relative h-12 w-12 overflow-hidden rounded-full p-2 transition-transform group-hover:scale-105 border border-amber-600/30 bg-zinc-800">
                                <img src="/logo.webp" alt="Logo" className="h-full w-full object-contain" />
                            </div>
                            <span className="font-serif font-bold text-2xl tracking-wider text-white hidden sm:block">
                                VŠECHNOCAFFE
                            </span>
                        </Link>
                    </div>

                    {/* Right: Navigation Links */}
                    <div className="flex items-center gap-8">
                        <Link
                            href="/"
                            className="text-sm font-medium uppercase tracking-wider text-gray-300 hover:text-white transition-colors duration-300"
                        >
                            Domů
                        </Link>

                        <Link
                            href="/restaurace"
                            className="text-sm font-medium uppercase tracking-wider text-gray-300 hover:text-amber-500 transition-colors duration-300"
                        >
                            Restaurace
                        </Link>

                        <Link
                            href="/club"
                            className="text-sm font-medium uppercase tracking-wider text-gray-300 hover:text-blue-400 transition-colors duration-300"
                        >
                            Club
                        </Link>

                        <Link
                            href="/o-nas"
                            className="text-sm font-medium uppercase tracking-wider text-gray-300 hover:text-white transition-colors duration-300"
                        >
                            O nás
                        </Link>

                        <Link
                            href="/kontakt"
                            className="px-6 py-2.5 rounded-full text-sm font-bold uppercase tracking-wider bg-amber-600 text-white hover:bg-amber-500 transition-all duration-300 hover:scale-105 shadow-lg shadow-amber-600/50"
                        >
                            Kontakt
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
