"use client"

import Link from "next/link"
import { Phone, Search, Menu, Sun, Moon, X } from "lucide-react"
import { useTheme } from "@/components/ThemeProvider"
import { useEffect, useState } from "react"

const navItems = [
    { name: "Home", href: "/" },
    { name: "Inventory", href: "/inventory" },
    { name: "Services", href: "/services" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
]

export default function Header() {
    const { theme, setTheme } = useTheme()
    const [mounted, setMounted] = useState(false)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [resolvedDark, setResolvedDark] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    useEffect(() => {
        const check = () => setResolvedDark(document.documentElement.classList.contains("dark"))
        check()
        const obs = new MutationObserver(check)
        obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
        return () => obs.disconnect()
    }, [theme])

    const isDark = theme === "dark" || (theme === "system" && resolvedDark)

    return (
        <header className="fixed w-full z-50 bg-white/90 dark:bg-black/50 backdrop-blur-md border-b border-gray-200 dark:border-white/5 transition-all duration-300">
            <div className="container mx-auto px-4">
                {/* Top bar */}
                <div className="hidden lg:flex justify-between items-center py-2 border-b border-gray-200 dark:border-white/5 text-[10px] uppercase tracking-widest text-gray-600 dark:text-gray-400 font-bold">
                    <div className="flex space-x-6">
                        <span>Welcome to Manga Motors Autos</span>
                        <span>Monday - Saturday: 9:00AM - 8:00PM</span>
                    </div>
                    <div className="flex space-x-6 items-center">
                        <Link href="tel:+234800MANGA" className="flex items-center hover:text-red-600 transition-colors">
                            <Phone size={12} className="mr-2" /> +234 800 MANGA
                        </Link>
                        <div className="flex space-x-4">
                            <Link href="https://www.facebook.com/muhammad.manga.146/" target="_blank" className="hover:text-red-500">FB</Link>
                            <Link href="https://www.tiktok.com/@manga.motors?_r=1&_t=ZS-943lLXdSB2l" target="_blank" className="hover:text-red-500">TK</Link>
                            <Link href="https://www.instagram.com/manga_automobiles?igsh=ZWF5cnEyM2g2Z2ti" target="_blank" className="hover:text-red-500">IG</Link>
                        </div>
                    </div>
                </div>

                {/* Main Nav */}
                <div className="flex justify-between items-center py-4 lg:py-6">
                    <Link href="/" className="group">
                        <span className="text-2xl md:text-3xl font-black italic tracking-tighter text-black dark:text-white">
                            MANGA <span className="text-red-600 group-hover:text-red-500 transition-colors">MOTORS</span>
                        </span>
                    </Link>

                    <nav className="hidden lg:flex items-center space-x-8 xl:space-x-10 text-[11px] uppercase tracking-[0.2em] font-black text-black dark:text-white">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="relative py-2 hover:text-red-600 transition-colors after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-red-600 after:transition-all hover:after:w-full"
                            >
                                {item.name}
                            </Link>
                        ))}
                    </nav>

                    <div className="flex items-center space-x-4 md:space-x-6">
                        {mounted && (
                            <button
                                onClick={() => setTheme(isDark ? "light" : "dark")}
                                className="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors"
                                aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
                            >
                                {isDark ? <Sun size={20} className="text-white" /> : <Moon size={20} className="text-gray-700" />}
                            </button>
                        )}
                        <button className="text-black dark:text-white hover:text-red-600 transition-colors p-2 md:p-0">
                            <Search size={20} strokeWidth={3} />
                        </button>
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="lg:hidden text-black dark:text-white p-2"
                            aria-label="Toggle menu"
                        >
                            {mobileMenuOpen ? <X size={24} strokeWidth={3} /> : <Menu size={24} strokeWidth={3} />}
                        </button>
                        <Link
                            href="/inventory"
                            className="hidden sm:inline-block bg-red-600 hover:bg-red-700 text-white px-8 py-3.5 text-[10px] font-black uppercase tracking-[0.2em] transition-all transform hover:-translate-y-0.5"
                        >
                            Add Listing
                        </Link>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <nav className="lg:hidden py-4 border-t border-gray-200 dark:border-white/10">
                        <div className="flex flex-col space-y-1">
                            {navItems.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="py-3 px-2 text-[11px] uppercase tracking-[0.2em] font-black text-black dark:text-white hover:text-red-600 hover:bg-gray-100 dark:hover:bg-white/5 transition-colors rounded"
                                >
                                    {item.name}
                                </Link>
                            ))}
                            <Link
                                href="/inventory"
                                onClick={() => setMobileMenuOpen(false)}
                                className="mt-2 inline-block bg-red-600 hover:bg-red-700 text-white px-6 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-center rounded"
                            >
                                Add Listing
                            </Link>
                        </div>
                    </nav>
                )}
            </div>
        </header>
    )
}
