'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AppMode, MODES } from '../lib/types';
import { getModeFromTime } from '../lib/utils';

interface ModeContextType {
    mode: AppMode;
    setMode: (mode: AppMode) => void;
    isManualOverride: boolean;
    toggleMode: () => void; // For simple cycling through modes
}

const ModeContext = createContext<ModeContextType | undefined>(undefined);

export function ModeProvider({ children }: { children: ReactNode }) {
    const [mode, setMode] = useState<AppMode>(MODES.CAFE); // Default initial state
    const [isManualOverride, setIsManualOverride] = useState(false);

    // Initialize mode on client side to avoid hydration mismatch
    useEffect(() => {
        if (!isManualOverride) {
            setMode(getModeFromTime());
        }

        // Optional: Set up an interval to check time every minute
        const interval = setInterval(() => {
            if (!isManualOverride) {
                setMode(getModeFromTime());
            }
        }, 60000);

        return () => clearInterval(interval);
    }, [isManualOverride]);

    const handleSetMode = (newMode: AppMode) => {
        setMode(newMode);
        setIsManualOverride(true);
    };

    const toggleMode = () => {
        setIsManualOverride(true);
        if (mode === MODES.CAFE) setMode(MODES.RESTAURANT);
        else if (mode === MODES.RESTAURANT) setMode(MODES.CLUB);
        else setMode(MODES.CAFE);
    };

    return (
        <ModeContext.Provider value={{ mode, setMode: handleSetMode, isManualOverride, toggleMode }}>
            {children}
        </ModeContext.Provider>
    );
}

export function useMode() {
    const context = useContext(ModeContext);
    if (context === undefined) {
        throw new Error('useMode must be used within a ModeProvider');
    }
    return context;
}
