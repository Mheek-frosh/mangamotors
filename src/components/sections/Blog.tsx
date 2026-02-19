import Link from "next/link"

const posts = [
    {
        title: "How to maintain your luxury vehicle during wet season",
        date: "May 15, 2026",
        category: "Maintenance",
        image: "https://cardealer.potenzaglobalsolutions.com/elementor/wp-content/uploads/sites/2/2021/05/blog4.jpg"
    },
    {
        title: "Top 10 features to look for in your next SUV purchase",
        date: "May 10, 2026",
        category: "Buying Guide",
        image: "https://cardealer.potenzaglobalsolutions.com/elementor/wp-content/uploads/sites/2/2021/05/blog2.jpg"
    },
    {
        title: "The future of electric cars in the Nigerian market",
        date: "May 05, 2026",
        category: "Industry News",
        image: "https://cardealer.potenzaglobalsolutions.com/elementor/wp-content/uploads/sites/2/2021/05/blog3.jpg"
    }
]

export default function Blog() {
    return (
        <section className="py-16 md:py-24 bg-gray-50 dark:bg-neutral-900 transition-colors duration-300">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 space-y-6 md:space-y-0 text-center md:text-left">
                    <div className="space-y-4">
                        <h2 className="text-xs font-black uppercase tracking-[0.5em] text-red-600">Our Journal</h2>
                        <h3 className="text-4xl md:text-5xl font-black italic uppercase tracking-tighter text-slate-900 dark:text-white">Latest News & Articles</h3>
                    </div>
                    <Link href="/blog" className="text-sm font-black uppercase tracking-widest text-red-600 hover:text-red-700 dark:hover:text-white transition-colors flex items-center group">
                        View All Posts
                        <span className="ml-3 w-8 h-px bg-red-600 group-hover:bg-red-700 dark:group-hover:bg-white transition-all" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {posts.map((post, i) => (
                        <article key={i} className="group cursor-pointer">
                            <div className="relative h-64 overflow-hidden mb-6 border border-slate-200 dark:border-white/5">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
                                />
                                <div className="absolute top-4 right-4 bg-white dark:bg-white/90 text-slate-900 dark:text-black text-[9px] font-black px-3 py-1 uppercase tracking-widest">
                                    {post.category}
                                </div>
                            </div>
                            <div className="space-y-3">
                                <div className="text-[10px] font-bold text-red-600 uppercase tracking-widest">
                                    {post.date}
                                </div>
                                <h4 className="text-lg font-black uppercase tracking-tight leading-tight text-slate-900 dark:text-white group-hover:text-red-600 transition-colors line-clamp-2">
                                    {post.title}
                                </h4>
                                <p className="text-slate-600 dark:text-gray-500 text-sm line-clamp-2">
                                    Car Dealer is the most entice, creative, modern and multipurpose auto dealer premium theme.
                                </p>
                                <Link href="#" className="inline-block pt-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 dark:text-white border-b-2 border-red-600/30 hover:border-red-600 transition-all leading-relaxed">
                                    Read Full Article
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}
