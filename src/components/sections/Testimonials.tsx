import { Quote } from "lucide-react"

const testimonials = [
    {
        text: "Excellent service and a great selection of high-quality vehicles. Manga Motors Autos made the buying process smooth and professional.",
        author: "James Wilson",
        role: "Happy Customer",
        avatar: "https://i.pravatar.cc/150?u=james"
    },
    {
        text: "The best dealership in Nigeria. Their attention to detail and customer care is unmatched. Highly recommended for luxury car lovers.",
        author: "Sarah Ahmed",
        role: "CEO, Tech Solutions",
        avatar: "https://i.pravatar.cc/150?u=sarah"
    },
    {
        text: "I was impressed by their transparency and expertise. They helped me find the perfect car within my budget. Truly premium experience.",
        author: "Michael Obi",
        role: "Business Owner",
        avatar: "https://i.pravatar.cc/150?u=michael"
    }
]

export default function Testimonials() {
    return (
        <section className="py-16 md:py-24 bg-gray-50 dark:bg-black relative overflow-hidden transition-colors duration-300">
            <div className="absolute left-0 top-0 w-64 h-64 bg-red-600/5 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-xs font-black uppercase tracking-[0.5em] text-red-600">Client Feedback</h2>
                    <h3 className="text-4xl md:text-5xl font-black italic uppercase tracking-tighter text-slate-900 dark:text-white">What Our Customers Say</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {testimonials.map((t, i) => (
                        <div key={i} className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 p-8 md:p-12 relative group hover:border-red-600/30 transition-all duration-500 shadow-lg shadow-slate-200/50 dark:shadow-none">
                            <Quote className="absolute top-6 right-6 md:top-8 md:right-8 text-slate-200 dark:text-white/5 group-hover:text-red-600/20 transition-colors" size={48} />

                            <div className="flex items-center space-x-4 mb-8">
                                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-red-600/20 group-hover:border-red-600 transition-colors">
                                    <img src={t.avatar} alt={t.author} className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-black uppercase tracking-widest text-slate-900 dark:text-white">{t.author}</h4>
                                    <p className="text-[10px] text-red-600 font-bold uppercase tracking-widest">{t.role}</p>
                                </div>
                            </div>

                            <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed italic">
                                "{t.text}"
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
