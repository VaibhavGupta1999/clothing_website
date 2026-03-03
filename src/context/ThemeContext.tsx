'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type ThemeName = 'cyber' | 'sunset';

interface ThemeContextType {
    theme: ThemeName;
    toggleTheme: () => void;
    themeName: string;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_KEY = 'genz-store-theme';

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setTheme] = useState<ThemeName>('cyber');

    useEffect(() => {
        const saved = localStorage.getItem(THEME_KEY) as ThemeName | null;
        if (saved && (saved === 'cyber' || saved === 'sunset')) {
            setTheme(saved);
        }
    }, []);

    useEffect(() => {
        localStorage.setItem(THEME_KEY, theme);
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => (prev === 'cyber' ? 'sunset' : 'cyber'));
    };

    const themeName = theme === 'cyber' ? 'Cyber Neon' : 'Golden Sunset';

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme, themeName }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
}
