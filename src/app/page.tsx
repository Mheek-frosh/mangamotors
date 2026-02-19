import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import Services from "@/components/sections/Services"
import FeaturedCars from "@/components/sections/FeaturedCars"
import ElectricPromo from "@/components/sections/ElectricPromo"
import Testimonials from "@/components/sections/Testimonials"
import Blog from "@/components/sections/Blog"
import { Search, ChevronDown } from "lucide-react"
import herocar from "@/assets/herocar.png"

export default function Home() {
    return (
        <div className="min-h-screen bg-gray-100 dark:bg-black text-gray-900 dark:text-white transition-colors duration-300">
            <Header />

            <main>
                {/* Hero Section */}
                <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-white dark:bg-zinc-900 transition-colors duration-500">

                    {/* Background Pattern/Elements */}
                    <div className="absolute inset-0 z-0 pointer-events-none">
                        {/* Red Curve/Shape at Bottom */}
                        <div className="absolute bottom-0 left-0 right-0 h-[35vh] md:h-[45vh] bg-[#e63334] dark:bg-red-900 [clip-path:polygon(0_20%,100%_0,100%_100%,0%_100%)] transition-colors duration-500" />
                        <div className="absolute top-20 right-10 opacity-5">
                            <span className="text-[15rem] font-black text-black dark:text-white">CARS</span>
                        </div>
                    </div>

                    <div className="container mx-auto px-4 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center h-full">

                        {/* Left Content */}
                        <div className="pt-10 lg:pt-0 space-y-8">
                            <h2 className="text-[#e63334] text-sm font-black uppercase tracking-[0.2em] mb-4 animate-in fade-in slide-in-from-bottom duration-700">
                                Over 4000 Latest Cars In Manga Motors
                            </h2>
                            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-slate-900 dark:text-white tracking-tighter leading-[0.9] mb-8 animate-in fade-in slide-in-from-left duration-1000 delay-200">
                                Find What <br />
                                Are You <br />
                                <span className="text-[#e63334]">Looking For</span>
                            </h1>

                            <p className="text-slate-500 dark:text-gray-400 max-w-md text-lg leading-relaxed">
                                Manga Motors is Nigeria's most trusted luxury car dealer, providing premium vehicles and exceptional services to our elite clientele.
                            </p>

                            <button className="bg-slate-900 dark:bg-white text-white dark:text-black px-10 py-5 text-sm font-black uppercase tracking-widest hover:bg-[#e63334] dark:hover:bg-[#e63334] hover:text-white transition-all duration-300">
                                More Information
                            </button>
                        </div>

                        {/* Right Content - Car & Search */}
                        <div className="relative h-full flex flex-col justify-end pb-20 mt-10 lg:mt-0">
                            {/* Car Image - Overlapping */}
                            <div className="relative z-20 translate-y-10 lg:translate-x-10 transform transition-transform hover:scale-105 duration-700">
                                <img
                                    src={herocar.src}
                                    alt="Luxury Car"
                                    className="w-full h-auto object-contain drop-shadow-2xl"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Search Bar - Floating */}
                    <div className="absolute bottom-0 left-0 right-0 bg-[#e63334] dark:bg-red-900 p-6 md:p-10 z-30 transition-colors duration-500">
                        <div className="container mx-auto">
                            <div className="flex flex-col md:flex-row items-center justify-between text-white space-y-4 md:space-y-0">
                                <div className="flex items-center space-x-4">
                                    <span className="text-2xl font-black uppercase italic tracking-tighter">I Want To Buy</span>
                                    <div className="hidden md:flex space-x-4 text-xs font-bold uppercase tracking-widest">
                                        <a href="#" className="border-b-2 border-white pb-1">All Vehicles</a>
                                        <a href="#" className="opacity-70 hover:opacity-100">Certified</a>
                                        <a href="#" className="opacity-70 hover:opacity-100">New</a>
                                        <a href="#" className="opacity-70 hover:opacity-100">Used</a>
                                    </div>
                                </div>
                                <div className="text-sm font-bold uppercase tracking-widest flex items-center">
                                    <span className="mr-2">▶</span> (44) Vehicles
                                </div>
                            </div>

                            {/* Search Inputs */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-6 md:mt-8">
                                <div className="relative group">
                                    <select className="w-full bg-white text-black px-6 py-4 text-xs font-bold uppercase tracking-widest appearance-none focus:outline-none focus:ring-2 focus:ring-black">
                                        <option>Year</option>
                                        <option>2024</option>
                                        <option>2023</option>
                                    </select>
                                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" size={14} />
                                </div>
                                <div className="relative group">
                                    <select className="w-full bg-white text-black px-6 py-4 text-xs font-bold uppercase tracking-widest appearance-none focus:outline-none focus:ring-2 focus:ring-black">
                                        <option>Make</option>
                                        <option>Audi</option>
                                        <option>BMW</option>
                                    </select>
                                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" size={14} />
                                </div>
                                <div className="relative group">
                                    <select className="w-full bg-white text-black px-6 py-4 text-xs font-bold uppercase tracking-widest appearance-none focus:outline-none focus:ring-2 focus:ring-black">
                                        <option>Model</option>
                                        <option>A4</option>
                                        <option>X5</option>
                                    </select>
                                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" size={14} />
                                </div>
                                <button className="bg-black text-white px-8 py-4 text-xs font-black uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all flex items-center justify-center">
                                    Search Inventory
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="promo">
                    <ElectricPromo />
                </section>

                <section id="inventory">
                    <FeaturedCars />
                </section>

                <section id="services">
                    <Services />
                </section>

                <section id="testimonials">
                    <Testimonials />
                </section>

                <section id="blog">
                    <Blog />
                </section>

            </main>

            <Footer />

        </div>
    )
}
