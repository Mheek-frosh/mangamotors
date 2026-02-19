"use client"

import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import { MapPin, Phone, Mail } from "lucide-react"
import { useState } from "react"

const ADDRESS = "no 34 shehu shagari way maitama by transcorp hilton millienium park abuja nigeria"
const MAP_QUERY = encodeURIComponent("34 Shehu Shagari Way, Maitama, Abuja, Nigeria")
const GOOGLE_MAP_URL = `https://www.google.com/maps?q=${MAP_QUERY}`

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        console.log("Form submitted:", formData)
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    return (
        <div className="min-h-screen bg-white dark:bg-black text-slate-900 dark:text-white transition-colors duration-300">
            <Header />

            <main className="pt-24 md:pt-32 pb-16">
                <div className="container mx-auto px-4">
                    <h1 className="text-3xl md:text-5xl font-black italic uppercase tracking-tighter mb-4 text-slate-900 dark:text-white">
                        Contact <span className="text-red-600">Us</span>
                    </h1>
                    <p className="text-slate-600 dark:text-gray-400 mb-12 max-w-2xl">
                        Get in touch with our team. We&apos;re here to help you find the perfect vehicle or answer any questions.
                    </p>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                        {/* Contact Form */}
                        <div className="order-2 lg:order-1">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label htmlFor="name" className="block text-xs font-black uppercase tracking-widest mb-2 text-slate-600 dark:text-gray-400">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full bg-white dark:bg-white/5 border border-gray-300 dark:border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-red-600 transition-colors text-gray-900 dark:text-white"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div>
                                        <label htmlFor="email" className="block text-xs font-black uppercase tracking-widest mb-2 text-slate-600 dark:text-gray-400">
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            required
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="w-full bg-white dark:bg-white/5 border border-gray-300 dark:border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-red-600 transition-colors text-gray-900 dark:text-white"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="phone" className="block text-xs font-black uppercase tracking-widest mb-2 text-slate-600 dark:text-gray-400">
                                            Phone
                                        </label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="w-full bg-white dark:bg-white/5 border border-gray-300 dark:border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-red-600 transition-colors text-gray-900 dark:text-white"
                                            placeholder="+234 800 000 0000"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="subject" className="block text-xs font-black uppercase tracking-widest mb-2 text-slate-600 dark:text-gray-400">
                                        Subject
                                    </label>
                                    <select
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        className="w-full bg-white dark:bg-white/5 border border-gray-300 dark:border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-red-600 transition-colors text-gray-900 dark:text-white"
                                    >
                                        <option value="">Select a topic</option>
                                        <option value="inquiry">Vehicle Inquiry</option>
                                        <option value="service">Service Request</option>
                                        <option value="partnership">Partnership</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-xs font-black uppercase tracking-widest mb-2 text-slate-600 dark:text-gray-400">
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        required
                                        rows={5}
                                        value={formData.message}
                                        onChange={handleChange}
                                        className="w-full bg-white dark:bg-white/5 border border-gray-300 dark:border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-red-600 transition-colors text-gray-900 dark:text-white resize-none"
                                        placeholder="Tell us how we can help..."
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white px-10 py-4 text-sm font-black uppercase tracking-[0.2em] transition-all"
                                >
                                    Send Message
                                </button>
                            </form>
                        </div>

                        {/* Address & Map */}
                        <div className="order-1 lg:order-2 space-y-8">
                            <div className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 p-8 space-y-6 shadow-sm dark:shadow-none">
                                <h3 className="text-sm font-black uppercase tracking-widest text-red-600">Our Location</h3>
                                <div className="space-y-4">
                                    <div className="flex items-start gap-4">
                                        <MapPin className="text-red-600 shrink-0 mt-1" size={20} />
                                        <div>
                                            <p className="font-bold text-sm mb-1 text-slate-900 dark:text-white">Address</p>
                                            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                                                {ADDRESS}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <Phone className="text-red-600 shrink-0" size={20} />
                                        <div>
                                            <p className="font-bold text-sm mb-1 text-slate-900 dark:text-white">Phone</p>
                                            <a href="tel:+234800MANGA" className="text-gray-600 dark:text-gray-400 hover:text-red-600 transition-colors">
                                                +234 800 MANGA
                                            </a>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <Mail className="text-red-600 shrink-0" size={20} />
                                        <div>
                                            <p className="font-bold text-sm mb-1 text-slate-900 dark:text-white">Email</p>
                                            <a href="mailto:info@mangamotors.com" className="text-gray-600 dark:text-gray-400 hover:text-red-600 transition-colors">
                                                info@mangamotors.com
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Google Map Embed */}
                            <div className="aspect-video w-full overflow-hidden border border-slate-200 dark:border-white/10 min-h-[250px] md:min-h-[300px]">
                                <iframe
                                    src={`https://maps.google.com/maps?q=${MAP_QUERY}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                                    title="Manga Motors Location - 34 Shehu Shagari Way, Maitama, Abuja"
                                    className="w-full h-full min-h-[250px] md:min-h-[300px]"
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                />
                            </div>

                            <a
                                href={GOOGLE_MAP_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-sm font-bold text-red-600 hover:text-red-500 transition-colors"
                            >
                                <MapPin size={18} />
                                Open in Google Maps
                            </a>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    )
}
