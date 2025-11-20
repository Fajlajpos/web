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
    switch (mode) {
        case MODES.CAFE:
            return {
                background: 'bg-white', // White Background
                foreground: 'text-[#3E2723]', // Dark Coffee Brown
                primary: 'bg-[#5D4037]', // Medium Brown
                accent: 'text-[#8D6E63]', // Warm Brown Accent
                grey: 'text-[#757575]', // Grey for subtle elements
                button: 'bg-[#3E2723] text-white hover:bg-[#4E342E] shadow-md',
                overlay: 'bg-[#3E2723]/40',
            };
        case MODES.RESTAURANT:
            return {
                background: 'bg-[#2C1810]', // Dark Chocolate Brown
                foreground: 'text-[#F5F1E8]', // Cream
                primary: 'bg-[#4E342E]', // Dark Brown
                accent: 'text-[#A1887F]', // Warm Taupe
                grey: 'text-[#424242]', // Dark Grey
                button: 'bg-[#3E2723] text-white hover:bg-[#4E342E] shadow-md',
                overlay: 'bg-[#2C1810]/40',
            };
        case MODES.CLUB:
            return {
                background: 'bg-[#0D1117]', // Very Dark (Almost Black)
                foreground: 'text-[#F5F1E8]', // Cream
                primary: 'bg-[#1A1A1A]', // Dark Grey
                accent: 'text-[#58A6FF]', // Bright Azure Blue
                accentSecondary: 'text-[#79C0FF]', // Light Blue
                grey: 'text-[#8B949E]', // Medium Grey
                button: 'bg-[#58A6FF] text-[#0D1117] hover:bg-[#79C0FF] shadow-lg shadow-[#58A6FF]/50',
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
