'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useCart } from '@/context/CartContext';
import { useTheme } from '@/context/ThemeContext';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { toggleCart, totalItems } = useCart();
    const { theme, toggleTheme } = useTheme();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { href: '/', label: 'Home' },
        { href: '/shop', label: 'Shop' },
        { href: '/about', label: 'About' },
    ];

    const navBg = theme === 'sunset'
        ? (isScrolled ? 'bg-white/70 backdrop-blur-xl border-black/10 shadow-lg shadow-amber-500/10' : 'bg-white/40 backdrop-blur-sm border-black/5')
        : (isScrolled ? 'glass-card border-white/10 shadow-lg shadow-purple-500/10' : 'bg-black/20 backdrop-blur-sm border-white/5');

    const textColor = theme === 'sunset' ? 'text-stone-800' : 'text-white';
    const mutedColor = theme === 'sunset' ? 'text-stone-500 hover:text-stone-900' : 'text-muted-text hover:text-white';
    const iconHover = theme === 'sunset' ? 'hover:bg-black/5' : 'hover:bg-white/5';

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 h-20 flex items-center transition-all duration-500 border-b ${navBg}`}
        >
            <div className="container-custom">
                {/* Grid layout: 3 equal columns for true centering */}
                <div className="grid grid-cols-3 items-center">
                    {/* Left: Logo */}
                    <div className="flex items-center">
                        <Link href="/" className="group flex items-center gap-2">
                            <span className="text-xl sm:text-2xl font-bold gradient-text group-hover:text-glow-pink transition-all">
                                Clothing Store
                            </span>
                        </Link>
                    </div>

                    {/* Center: Navigation Links */}
                    <div className="hidden md:flex items-center justify-center gap-8">
                        {navLinks.map(link => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`relative text-sm font-medium transition-colors group ${mutedColor}`}
                            >
                                {link.label}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-neon-pink to-electric-purple group-hover:w-full transition-all duration-300" />
                            </Link>
                        ))}
                    </div>

                    {/* Right: Actions */}
                    <div className={`flex items-center justify-end gap-2 ${textColor}`}>
                        {/* Theme Toggle */}
                        <button
                            onClick={toggleTheme}
                            className={`p-2 rounded-full ${iconHover} transition-all duration-300 group`}
                            aria-label="Toggle theme"
                            title={theme === 'cyber' ? 'Switch to Sunset theme' : 'Switch to Cyber theme'}
                        >
                            <div className="relative w-6 h-6">
                                {/* Moon icon (cyber/dark) */}
                                <svg
                                    className={`w-6 h-6 absolute inset-0 transition-all duration-300 ${theme === 'cyber' ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 rotate-90 scale-50'}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={1.5}
                                        d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z"
                                    />
                                </svg>
                                {/* Sun icon (sunset/light) */}
                                <svg
                                    className={`w-6 h-6 absolute inset-0 transition-all duration-300 ${theme === 'sunset' ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={1.5}
                                        d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z"
                                    />
                                </svg>
                            </div>
                        </button>

                        {/* User/Account Button */}
                        <Link
                            href="/login"
                            className={`p-2 rounded-full ${iconHover} transition-colors`}
                            aria-label="Account"
                        >
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={1.5}
                                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                />
                            </svg>
                        </Link>

                        {/* Cart Button */}
                        <button
                            onClick={toggleCart}
                            className={`relative p-2 rounded-full ${iconHover} transition-colors`}
                            aria-label="Open cart"
                        >
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={1.5}
                                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                                />
                            </svg>
                            {totalItems > 0 && (
                                <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center text-xs font-bold bg-neon-pink text-white rounded-full animate-pulse-glow">
                                    {totalItems}
                                </span>
                            )}
                        </button>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className={`md:hidden p-2 rounded-full ${iconHover} transition-colors`}
                            aria-label="Toggle menu"
                        >
                            <div className="w-5 h-4 flex flex-col justify-between">
                                <span
                                    className={`w-full h-0.5 ${theme === 'sunset' ? 'bg-stone-800' : 'bg-white'} transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}
                                />
                                <span
                                    className={`w-full h-0.5 ${theme === 'sunset' ? 'bg-stone-800' : 'bg-white'} transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}
                                />
                                <span
                                    className={`w-full h-0.5 ${theme === 'sunset' ? 'bg-stone-800' : 'bg-white'} transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}
                                />
                            </div>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <div
                    className={`md:hidden overflow-hidden transition-all duration-300 ${isMobileMenuOpen ? 'max-h-64 mt-4' : 'max-h-0'
                        }`}
                >
                    <div className="glass-card p-4 space-y-3">
                        {navLinks.map(link => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="block py-2 px-4 text-center font-medium hover:bg-white/5 rounded-lg transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </nav>
    );
}
