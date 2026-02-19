"use client"
import Link from "next/link"
import Image from "next/image"
import { Fuel, Gauge, Settings, X, ChevronRight } from "lucide-react"
import second from "@/assets/second.png"
import { useState } from "react"
import car1 from "@/assets/2.jpg"
import car2 from "@/assets/3.jpg"
import car3 from "@/assets/4.jpg"
import car4 from "@/assets/5.jpg"

const cars = [
    {
        id: 1,
        name: "2017 Audi A4 Prestige",
        price: "₦23,900,000",
        image: car1.src,
        mileage: "12,000",
        fuel: "Petrol",
        transmission: "Auto",
    },
    {
        id: 2,
        name: "2017 Audi A7 3.0T Prestige",
        price: "₦45,500,000",
        image: car2.src,
        mileage: "8,500",
        fuel: "Petrol",
        transmission: "Auto",
    },
    {
        id: 3,
        name: "2017 Bentley Bentayga",
        price: "₦150,000,000",
        image: car3.src,
        mileage: "5,200",
        fuel: "Petrol",
        transmission: "Auto",
    },
    {
        id: 4,
        name: "2017 Bentley Flying Spur",
        price: "₦120,400,000",
        image: car4.src,
        mileage: "15,000",
        fuel: "Petrol",
        transmission: "Auto",
    },
]

export default function FeaturedCars() {
    const [selectedCar, setSelectedCar] = useState<typeof cars[0] | null>(null)

    return (
        <section className="py-16 md:py-24 bg-slate-100 dark:bg-black bg-cover bg-center relative transition-colors duration-300" style={{ backgroundImage: `url(${second.src})` }}>
            <div className="absolute inset-0 bg-white/90 dark:hidden"></div>
            <div className="absolute inset-0 bg-black/90 hidden dark:block"></div>
            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 space-y-6 md:space-y-0">
                    <div className="space-y-4">
                        <h2 className="text-xs font-black uppercase tracking-[0.5em] text-red-600">Premium Inventory</h2>
                        <h3 className="text-3xl md:text-5xl font-black italic uppercase tracking-tighter text-slate-900 dark:text-white">Our Featured Cars</h3>
                    </div>
                    <Link href="/inventory" className="text-sm font-black uppercase tracking-widest text-red-600 hover:text-red-700 dark:hover:text-white transition-colors flex items-center group">
                        All Featured Cars
                        <span className="ml-3 w-8 h-px bg-red-600 group-hover:bg-red-700 dark:group-hover:bg-white transition-all" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {cars.map((car) => (
                        <div key={car.id} className="group bg-white dark:bg-neutral-900 border border-slate-200 dark:border-white/5 overflow-hidden hover:border-red-600/30 transition-all duration-500 shadow-xl dark:shadow-none">
                            <div className="relative h-64 overflow-hidden">
                                <Image
                                    src={car.image}
                                    alt={car.name}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-black px-3 py-1 uppercase tracking-widest">
                                    Featured
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 bg-black/60 backdrop-blur-md py-3 px-4 flex justify-between items-center translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                                    <span className="text-[10px] font-black uppercase tracking-widest">Details</span>
                                    <div className="flex space-x-3">
                                        <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
                                        <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                                        <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                                    </div>
                                </div>
                            </div>

                            <div className="p-6 space-y-4">
                                <h4 className="text-sm font-black uppercase tracking-widest truncate text-slate-900 dark:text-white group-hover:text-red-500 transition-colors">
                                    {car.name}
                                </h4>
                                <div className="text-xl font-black italic text-red-600 italic">
                                    {car.price}
                                </div>

                                <div className="pt-4 border-t border-slate-200 dark:border-white/5 grid grid-cols-3 gap-2">
                                    <div className="flex flex-col items-center space-y-1">
                                        <Gauge size={14} className="text-slate-500 dark:text-gray-500" />
                                        <span className="text-[10px] font-bold text-slate-600 dark:text-gray-400">{car.mileage}</span>
                                    </div>
                                    <div className="flex flex-col items-center space-y-1 border-x border-slate-200 dark:border-white/5">
                                        <Fuel size={14} className="text-slate-500 dark:text-gray-500" />
                                        <span className="text-[10px] font-bold text-slate-600 dark:text-gray-400">{car.fuel}</span>
                                    </div>
                                    <div className="flex flex-col items-center space-y-1">
                                        <Settings size={14} className="text-slate-500 dark:text-gray-500" />
                                        <span className="text-[10px] font-bold text-slate-600 dark:text-gray-400">{car.transmission}</span>
                                    </div>
                                </div>
                            </div>

                                <button
                                onClick={() => setSelectedCar(car)}
                                className="block w-full text-center py-4 bg-slate-900 dark:bg-white/10 hover:bg-red-600 dark:hover:bg-white/20 text-white text-[10px] font-black uppercase tracking-[0.2em] transition-all"
                            >
                                View Details
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Car Details Modal */}
            {selectedCar && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300"
                        onClick={() => setSelectedCar(null)}
                    />
                    <div className="relative bg-white dark:bg-neutral-900 border border-slate-200 dark:border-white/10 w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl animate-in zoom-in-95 duration-300">
                        <button
                            onClick={() => setSelectedCar(null)}
                            className="absolute top-6 right-6 p-2 bg-slate-200 dark:bg-black/50 hover:bg-red-600 text-slate-900 dark:text-white rounded-full transition-colors z-10"
                        >
                            <X size={20} />
                        </button>

                        <div className="grid grid-cols-1 lg:grid-cols-2">
                            <div className="relative h-[300px] lg:h-full min-h-[400px]">
                                <Image
                                    src={selectedCar.image}
                                    alt={selectedCar.name}
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent lg:hidden" />
                            </div>

                            <div className="p-8 lg:p-12 space-y-8">
                                <div className="space-y-4">
                                    <h2 className="text-xs font-black uppercase tracking-[0.5em] text-red-600">Vehicle Overview</h2>
                                    <h3 className="text-3xl md:text-4xl font-black italic uppercase tracking-tighter leading-none text-slate-900 dark:text-white">
                                        {selectedCar.name}
                                    </h3>
                                    <div className="text-3xl font-black italic text-red-600">
                                        {selectedCar.price}
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-gray-500">Mileage</p>
                                        <div className="flex items-center space-x-2">
                                            <Gauge size={16} className="text-red-600" />
                                            <span className="text-sm font-black uppercase tracking-widest text-slate-900 dark:text-white">{selectedCar.mileage} KM</span>
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-gray-500">Fuel Type</p>
                                        <div className="flex items-center space-x-2">
                                            <Fuel size={16} className="text-red-600" />
                                            <span className="text-sm font-black uppercase tracking-widest text-slate-900 dark:text-white">{selectedCar.fuel}</span>
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-gray-500">Transmission</p>
                                        <div className="flex items-center space-x-2">
                                            <Settings size={16} className="text-red-600" />
                                            <span className="text-sm font-black uppercase tracking-widest text-slate-900 dark:text-white">{selectedCar.transmission}</span>
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-gray-500">Drive Train</p>
                                        <div className="flex items-center space-x-2">
                                            <ChevronRight size={16} className="text-red-600" />
                                            <span className="text-sm font-black uppercase tracking-widest text-slate-900 dark:text-white">AWD</span>
                                        </div>
                                    </div>
                                </div>

                                <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed border-t border-slate-200 dark:border-white/5 pt-8">
                                    Experience luxury and performance with this {selectedCar.name}. Meticulously maintained and ready for its new owner. Manga Motors ensures every vehicle meets our highest standards of quality and excellence.
                                </p>

                                <div className="pt-4 flex flex-col sm:flex-row gap-4">
                                    <Link
                                        href={`/contact?car=${selectedCar.id}`}
                                        className="bg-red-600 hover:bg-white hover:text-black text-white px-8 py-4 text-xs font-black uppercase tracking-[0.2em] transition-all text-center flex-1"
                                    >
                                        Inquire Now
                                    </Link>
                                    <button className="border border-slate-300 dark:border-white/10 hover:border-red-600 px-8 py-4 text-xs font-black uppercase tracking-[0.2em] transition-all flex-1 text-center text-slate-900 dark:text-white">
                                        Download PDF
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    )
}
