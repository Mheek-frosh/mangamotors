import { ShieldCheck, Banknote, Landmark, Wrench } from "lucide-react"

const services = [
    {
        title: "CAR SERVICE & REPAIR",
        description: "Our service department is staffed with highly qualified technicians ready to answer your questions.",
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
    }
]

export default function Services() {
    return (
        <section className="py-16 md:py-24 bg-white dark:bg-neutral-900 transition-colors duration-300">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-xs font-black uppercase tracking-[0.5em] text-red-600">The Ultimate Choice</h2>
                    <h3 className="text-4xl md:text-5xl font-black italic uppercase tracking-tighter text-slate-900 dark:text-white">Why Choose Us</h3>
                    <div className="w-20 h-1 bg-red-600 mx-auto mt-4" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="group bg-white dark:bg-black/40 border border-slate-200 dark:border-white/5 p-8 md:p-10 hover:border-red-600/50 transition-all duration-500 hover:-translate-y-2 shadow-lg shadow-slate-200/50 dark:shadow-none"
                        >
                            <div className="w-16 h-16 bg-red-600/10 rounded-full flex items-center justify-center mb-8 group-hover:bg-red-600 transition-colors duration-500">
                                <service.icon className="text-red-600 group-hover:text-white transition-colors duration-500" size={32} />
                            </div>
                            <h4 className="text-sm font-black uppercase tracking-widest mb-4 text-slate-900 dark:text-white group-hover:text-red-500 transition-colors">
                                {service.title}
                            </h4>
                            <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed">
                                {service.description}
                            </p>
                            <div className="mt-8 overflow-hidden">
                                <button className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 dark:text-white flex items-center group/btn">
                                    Read More
                                    <span className="ml-2 w-0 group-hover/btn:w-8 h-px bg-red-600 transition-all duration-300" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
