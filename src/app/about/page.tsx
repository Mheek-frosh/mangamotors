"use client"

import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import Image from "next/image"
import { ChevronDown } from "lucide-react"
import { useState } from "react"
import ceoImage from "@/assets/ceo1.jpeg"

export default function AboutPage() {
    const [ceoOpen, setCeoOpen] = useState(false)

    return (
        <div className="min-h-screen bg-white dark:bg-black text-slate-900 dark:text-white transition-colors duration-300">
            <Header />

            <main className="pt-24 md:pt-32 pb-16">
                <div className="container mx-auto px-4">
                    <h1 className="text-3xl md:text-5xl font-black italic uppercase tracking-tighter mb-12 text-slate-900 dark:text-white">
                        About <span className="text-red-600">Us</span>
                    </h1>

                    {/* Company Section */}
                    <section className="mb-16 md:mb-24">
                        <h2 className="text-xs font-black uppercase tracking-[0.5em] text-red-600 mb-6">Our Story</h2>
                        <div className="max-w-3xl space-y-6">
                            <p className="text-slate-600 dark:text-gray-400 leading-relaxed">
                                Manga Motors Autos is Nigeria&apos;s most trusted luxury car dealer, providing premium vehicles and exceptional services to our elite clientele. Founded with a vision to redefine automotive excellence, we have built a reputation for quality, transparency, and customer satisfaction.
                            </p>
                            <p className="text-slate-600 dark:text-gray-400 leading-relaxed">
                                With over 15 years of experience in the automotive industry, we pride ourselves on offering a curated selection of the finest vehicles. Every car in our inventory undergoes rigorous inspection to ensure it meets our high standards before being presented to our customers.
                            </p>
                            <p className="text-slate-600 dark:text-gray-400 leading-relaxed">
                                Our showroom is located at the heart of Abuja, making it easy for clients across Nigeria to visit and experience our collection firsthand. We also offer nationwide delivery and comprehensive after-sales support.
                            </p>
                        </div>
                    </section>

                    {/* CEO Section - Dropdown */}
                    <section className="border-t border-slate-200 dark:border-white/10 pt-12">
                        <button
                            onClick={() => setCeoOpen(!ceoOpen)}
                            className="w-full flex items-center justify-between text-left py-4 hover:text-red-600 transition-colors"
                        >
                            <h2 className="text-xs font-black uppercase tracking-[0.5em] text-red-600">Company Leadership</h2>
                            <h3 className="text-lg md:text-xl font-black uppercase tracking-tight text-slate-900 dark:text-white">Meet Our CEO</h3>
                            <ChevronDown
                                size={24}
                                className={`text-slate-500 dark:text-gray-500 transition-transform duration-300 ${ceoOpen ? "rotate-180" : ""}`}
                            />
                        </button>

                        {ceoOpen && (
                            <div className="pt-8 pb-4 animate-in fade-in slide-in-from-top-2 duration-300">
                                <div className="flex flex-col lg:flex-row gap-10 items-start">
                                    <div className="relative w-full lg:w-80 h-80 lg:h-96 shrink-0 overflow-hidden border-4 border-red-600/20">
                                        <Image
                                            src={ceoImage}
                                            alt="Manga Muhammad - CEO"
                                            fill
                                            className="object-cover"
                                            sizes="(max-width: 1024px) 100vw, 320px"
                                        />
                                    </div>
                                    <div className="flex-1 space-y-6">
                                        <div>
                                            <h4 className="text-2xl md:text-3xl font-black italic uppercase tracking-tighter text-red-600">
                                                Manga Muhammad
                                            </h4>
                                            <p className="text-sm font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mt-1">
                                                Founder & Chief Executive Officer
                                            </p>
                                        </div>
                                        <p className="text-slate-600 dark:text-gray-400 leading-relaxed">
                                            Manga Muhammad founded Manga Motors Autos with a deep passion for automobiles and a commitment to excellence. Under his leadership, the company has grown into one of Nigeria&apos;s most respected luxury car dealerships.
                                        </p>
                                        <p className="text-slate-600 dark:text-gray-400 leading-relaxed">
                                            With a background in automotive engineering and business, he brings a unique perspective that ensures every vehicle meets the highest standards. His vision is to make premium automotive experiences accessible while maintaining uncompromising quality.
                                        </p>
                                        <p className="text-slate-600 dark:text-gray-400 leading-relaxed">
                                            &quot;We don&apos;t just sell cars—we build lasting relationships with our clients. Every vehicle that leaves our showroom is a testament to our dedication to excellence.&quot;
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </section>
                </div>
            </main>

            <Footer />
        </div>
    )
}
