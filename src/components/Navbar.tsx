'use client';

import Link from 'next/link';
import { useMode } from '../context/ModeContext';
import { MODES } from '../lib/types';

export default function Navbar() {
    const { mode, setMode } = useMode();

    return (
        <nav className="fixed top-0 w-full z-50 bg-zinc-900/95 backdrop-blur-md shadow-lg border-b border-zinc-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Left: Logo */}
                    <div className="flex-shrink-0">
                        <button onClick={() => setMode(null)} className="group flex items-center gap-3">
                            <div className="relative h-12 w-12 overflow-hidden rounded-full p-2 transition-transform group-hover:scale-110 duration-300 border border-amber-600/30 bg-zinc-800 group-hover:border-amber-600/60">
                                <img src="/logo.webp" alt="Logo" className="h-full w-full object-contain" />
                            </div>
                            <span className="font-serif font-bold text-2xl tracking-wider text-white hidden sm:block group-hover:text-amber-500 transition-colors duration-300">
                                VŠECHNOCAFFE
                            </span>
                        </button>
                    </div>

                    {/* Right: Mode Switchers + Navigation */}
                    <div className="flex items-center gap-6">
                        {/* Mode Switchers */}
                        <div className="flex items-center gap-2 bg-zinc-800 rounded-full p-1 border border-zinc-700">
                            <button
                                onClick={() => setMode(MODES.CAFE)}
                                className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${mode === MODES.CAFE ? 'bg-amber-700 text-white shadow-lg shadow-amber-700/50' : 'text-gray-400 hover:text-amber-400 hover:bg-zinc-700'}`}
                            >
                                Kavárna
                            </button>

                            <button
                                onClick={() => setMode(MODES.RESTAURANT)}
                                className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${mode === MODES.RESTAURANT ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/50' : 'text-gray-400 hover:text-amber-500 hover:bg-zinc-700'}`}
                            >
                                Restaurace
                            </button>

                            <button
                                onClick={() => setMode(MODES.CLUB)}
                                className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${mode === MODES.CLUB ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/50' : 'text-gray-400 hover:text-blue-400 hover:bg-zinc-700'}`}
                            >
                                Klub
                            </button>
                        </div>

                        {/* Divider */}
                        <div className="h-8 w-px bg-zinc-700"></div>

                        {/* Navigation Links */}
                        <Link
                            href="#menu"
                            className="text-sm font-medium uppercase tracking-wider text-gray-300 hover:text-white hover:scale-105 transition-all duration-300"
                        >
                            Menu
                        </Link>

                        <Link
                            href="#rezervovat"
                            className="px-6 py-2.5 rounded-full text-sm font-bold uppercase tracking-wider bg-amber-600 text-white hover:bg-amber-500 hover:shadow-lg hover:shadow-amber-600/50 transition-all duration-300 hover:scale-105"
                        >
                            Rezervovat
                        </Link>

                        <Link
                            href="#o-nas"
                            className="text-sm font-medium uppercase tracking-wider text-gray-300 hover:text-white hover:scale-105 transition-all duration-300"
                        >
                            O nás
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
