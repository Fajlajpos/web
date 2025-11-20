import { AppMode, MODES } from './types';

export function getModeFromTime(date: Date = new Date()): AppMode {
    const hour = date.getHours();

    // Café: 08:00 - 12:00
    if (hour >= 8 && hour < 12) {
        return MODES.CAFE;
    }

    // Restaurant: 12:00 - 21:00
    if (hour >= 12 && hour < 21) {
        return MODES.RESTAURANT;
    }

    // Club: 21:00 - 03:00 (and early morning hours until 8am for simplicity/fallback, or strictly 21-03)
    // For now, let's assume anything else is CLUB or closed, but let's default to CLUB for evening/night.
    // Actually, let's cover the full 24h cycle.
    // 03:00 - 08:00 -> Closed? Or fallback to Cafe? Let's default to CAFE for morning hours before 8 if needed, or just keep it simple.
    // PRD says: Club (21:00–03:00).

    if (hour >= 21 || hour < 3) {
        return MODES.CLUB;
    }

    // Default fallback (e.g. 03:00 - 08:00) - Let's say Café for now or Closed.
    // Given the prompt, let's default to CAFE.
    return MODES.CAFE;
}

export function getThemeVariables(mode: AppMode) {
    if (!mode) {
        return {
            background: 'bg-zinc-900',
            foreground: 'text-white',
            primary: 'bg-zinc-800',
            accent: 'text-gray-300',
            grey: 'text-gray-500',
            button: 'bg-amber-600 text-white hover:bg-amber-500 shadow-md',
            overlay: 'bg-black/50',
        };
    }

    switch (mode) {
        case MODES.CAFE:
            return {
                background: 'bg-white', // White Background
                foreground: 'text-[#3E2723]', // Dark Coffee Brown
                primary: 'bg-[#8D6E63]', // Warm Brown
                accent: 'text-[#8D6E63]', // Warm Brown Accent
                grey: 'text-[#757575]', // Grey for subtle elements
                button: 'bg-[#3E2723] text-white hover:bg-[#4E342E] shadow-lg hover:shadow-[#3E2723]/50',
                overlay: 'bg-[#3E2723]/40',
            };
        case MODES.RESTAURANT:
            return {
                background: 'bg-zinc-900', // Dark Background
                foreground: 'text-[#F5F1E8]', // Cream
                primary: 'bg-zinc-800', // Dark Grey
                accent: 'text-amber-500', // Amber Accent
                grey: 'text-[#424242]', // Dark Grey
                button: 'bg-amber-600 text-white hover:bg-amber-500 shadow-lg shadow-amber-600/50',
                overlay: 'bg-zinc-900/40',
            };
        case MODES.CLUB:
            return {
                background: 'bg-zinc-950', // Very Dark
                foreground: 'text-[#F5F1E8]', // Cream
                primary: 'bg-zinc-900', // Dark Grey
                accent: 'text-blue-400', // Bright Azure Blue
                accentSecondary: 'text-cyan-400', // Light Blue
                grey: 'text-[#8B949E]', // Medium Grey
                button: 'bg-blue-500 text-white hover:bg-blue-400 shadow-lg shadow-blue-500/50',
                overlay: 'bg-black/80',
            };
        default:
            return {
                background: 'bg-white',
                foreground: 'text-black',
                primary: 'bg-blue-600',
                accent: 'text-blue-500',
                grey: 'text-gray-500',
                button: 'bg-blue-600 text-white',
                overlay: 'bg-black/10',
            };
    }
}
