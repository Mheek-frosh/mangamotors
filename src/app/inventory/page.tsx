import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import FeaturedCars from "@/components/sections/FeaturedCars"

export const metadata = {
    title: "Inventory | Manga Motors Autos",
    description: "Browse our premium selection of luxury and high-quality vehicles at Manga Motors.",
}

export default function InventoryPage() {
    return (
        <div className="min-h-screen bg-gray-100 dark:bg-black text-gray-900 dark:text-white transition-colors duration-300">
            <Header />

            <main className="pt-24 md:pt-32 pb-16">
                <div className="container mx-auto px-4 mb-12">
                    <h1 className="text-3xl md:text-5xl font-black italic uppercase tracking-tighter">
                        Our <span className="text-red-600">Inventory</span>
                    </h1>
                    <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-2xl">
                        Discover our curated selection of premium vehicles. Each car is meticulously inspected and ready for its new owner.
                    </p>
                </div>

                <section>
                    <FeaturedCars />
                </section>
            </main>

            <Footer />
        </div>
    )
}
