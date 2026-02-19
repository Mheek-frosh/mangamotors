import Link from "next/link"
import Image from "next/image"
import mask from "@/assets/Mask_21-scaled-e1758983709900.webp"
import ceoImage from "@/assets/ceo1.jpeg"

export default function FeaturedContent() {
    return (
        <section className="relative py-16 md:py-24 bg-gray-50 dark:bg-neutral-900 overflow-hidden transition-colors duration-300">
            <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-5 pointer-events-none hidden lg:block">
                <span className="text-[120px] xl:text-[200px] font-black italic tracking-tighter leading-none whitespace-nowrap text-slate-100 dark:text-white">
                    MANGA MOTORS
                </span>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div className="relative">
                        <div className="relative z-10 border-8 border-red-600/20 p-4">
                            <img
                                src={mask.src}
                                alt="Electric Vehicle"
                                className="w-full h-auto"
                            />
                        </div>
                        <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-red-600/5 -z-0 animate-pulse" />

                        <div className="absolute -left-10 top-20 bg-red-600 p-8 shadow-2xl animate-in fade-in slide-in-from-left duration-1000">
                            <div className="text-4xl font-black italic tracking-tighter mb-1">15+</div>
                            <div className="text-[10px] font-bold uppercase tracking-widest opacity-80">Years of Excellence</div>
                        </div>
                    </div>

                    <div className="space-y-8">
                        <div className="space-y-4">
                            <h2 className="text-xs font-black uppercase tracking-[0.5em] text-red-600">The Modern Way</h2>
                            <h3 className="text-3xl md:text-5xl lg:text-6xl font-black italic uppercase tracking-tighter leading-none text-slate-900 dark:text-white">
                                Best Solution Provides <br /> <span className="text-red-600">Electric</span> Vehicle
                            </h3>
                        </div>

                        <p className="text-slate-600 dark:text-gray-400 leading-relaxed text-base md:text-lg">
                            Car Dealer is the most enticing, creative, modern and multipurpose auto dealer Premium WordPress Theme. Suitable for any car dealer websites, business or corporate websites.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4">
                            <div className="flex items-center space-x-6 group">
                                <div className="w-px h-12 bg-red-600 group-hover:h-16 transition-all duration-500" />
                                <div>
                                    <h4 className="text-sm font-black uppercase tracking-widest mb-1 text-slate-900 dark:text-white">Online Appointment</h4>
                                    <p className="text-xs text-slate-500 dark:text-gray-500">Easy booking system</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-6 group">
                                <div className="w-px h-12 bg-red-600 group-hover:h-16 transition-all duration-500" />
                                <div>
                                    <h4 className="text-sm font-black uppercase tracking-widest mb-1 text-slate-900 dark:text-white">Auto Rent Services</h4>
                                    <p className="text-xs text-slate-500 dark:text-gray-500">Premium car rentals</p>
                                </div>
                            </div>
                        </div>

                        <div className="pt-8 flex space-x-6 items-center">
                            <Link href="/services" className="inline-block bg-red-600 hover:bg-white hover:text-black text-white px-10 py-4 text-xs font-black uppercase tracking-[0.2em] transition-all">
                                Our Services
                            </Link>
                            <div className="flex items-center space-x-4">
                                    <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-red-600 shrink-0">
                                        <Image src={ceoImage} alt="Manga Muhammed - CEO" fill className="object-cover" sizes="48px" />
                                    </div>
                                    <div>
                                        <h5 className="text-sm font-black uppercase tracking-widest tracking-tighter text-slate-900 dark:text-white">Manga Muhammed</h5>
                                        <p className="text-[10px] text-slate-500 dark:text-gray-500 italic">Founder & CEO</p>
                                    </div>
                                </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
