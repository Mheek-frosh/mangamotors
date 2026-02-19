import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import Link from "next/link"
import { ShieldCheck, Banknote, Landmark, Wrench } from "lucide-react"

const services = [
    {
        title: "CAR SERVICE & REPAIR",
        description: "Our service department is staffed with highly qualified technicians ready to answer your questions and keep your vehicle in peak condition.",
        icon: Wrench,
    },
    {
        title: "ONLINE APPOINTMENT",
        description: "Schedule your service appointment online today! It's easy and convenient for our customers.",
        icon: ShieldCheck,
    },
    {
        title: "AUTO RENT SERVICES",
        description: "Looking for a short term rental? We offer a wide variety of vehicles for all your rental needs.",
        icon: Banknote,
    },
    {
        title: "FINANCING AVAILABLE",
        description: "We work with multiple lenders to get you the best possible rate and term for your new vehicle.",
        icon: Landmark,
    },
]

export const metadata = {
    title: "Services | Manga Motors Autos",
    description: "Premium automotive services including repair, maintenance, rentals, and financing.",
}

export default function ServicesPage() {
    return (
        <div className="min-h-screen bg-white dark:bg-black text-slate-900 dark:text-white transition-colors duration-300">
            <Header />

            <main className="pt-24 md:pt-32 pb-16">
                <div className="container mx-auto px-4 mb-16">
                    <h1 className="text-3xl md:text-5xl font-black italic uppercase tracking-tighter text-slate-900 dark:text-white">
                        Our <span className="text-red-600">Services</span>
                    </h1>
                    <p className="mt-4 text-slate-600 dark:text-gray-400 max-w-2xl">
                        From maintenance to financing, we provide comprehensive automotive solutions for every need.
                    </p>
                </div>

                <section className="py-12 md:py-16 bg-white dark:bg-neutral-900">
                    <div className="container mx-auto px-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
                            {services.map((service, index) => (
                                <div
                                    key={index}
                                    className="group bg-white dark:bg-black/40 border border-slate-200 dark:border-white/5 p-8 md:p-10 hover:border-red-600/50 transition-all duration-500 hover:-translate-y-1 shadow-lg shadow-slate-200/50 dark:shadow-none"
                                >
                                    <div className="w-16 h-16 bg-red-600/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-red-600 transition-colors duration-500">
                                        <service.icon className="text-red-600 group-hover:text-white transition-colors duration-500" size={32} />
                                    </div>
                                    <h3 className="text-sm font-black uppercase tracking-widest mb-4 text-slate-900 dark:text-white group-hover:text-red-500 transition-colors">
                                        {service.title}
                                    </h3>
                                    <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
                                        {service.description}
                                    </p>
                                    <Link
                                        href="/contact"
                                        className="text-[10px] font-black uppercase tracking-[0.2em] text-red-600 hover:text-red-500 flex items-center group/btn w-fit"
                                    >
                                        Learn More
                                        <span className="ml-2 w-0 group-hover/btn:w-6 h-px bg-red-600 transition-all duration-300" />
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <div className="container mx-auto px-4 mt-16 text-center">
                    <Link
                        href="/contact"
                        className="inline-block bg-red-600 hover:bg-red-700 text-white px-10 py-4 text-sm font-black uppercase tracking-[0.2em] transition-all"
                    >
                        Get In Touch
                    </Link>
                </div>
            </main>

            <Footer />
        </div>
    )
}
