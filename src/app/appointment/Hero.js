'use client'

import { motion } from 'framer-motion'
import { FiAward, FiCheckCircle, FiActivity, FiZap, FiCalendar } from 'react-icons/fi'
import Stats from '../components/Stats'

const fadeIn = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0 }
}

export default function Hero() {
    return (
        <section className="relative bg-white pt-20 lg:pt-20 overflow-hidden border-b border-slate-100">

            {/* Structural Background */}
            <div
                className="absolute inset-0 opacity-[0.02] pointer-events-none"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='1' height='1' fill='%23000'/%3E%3C/svg%3E")`
                }}
            />

            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">

                    {/* Column 1 */}
                    <motion.div
                        className="lg:col-span-7 space-y-8"
                        initial="hidden"
                        animate="visible"
                        variants={fadeIn}
                        transition={{ duration: 0.7 }}
                    >

                        {/* SYSTEM BADGE */}
                        <div className="inline-flex items-center space-x-3">
                            <div className="p-2 bg-slate-900 rounded-sm">
                                <FiCalendar className="text-blue-400 text-xs" />
                            </div>
                            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.3em]">
                                Fictional Sample Profile
                            </span>
                        </div>

                        {/* SYSTEM HEADING */}
                        <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 leading-[1.1] tracking-tight">
                            Appointment <br />
                            <span className="text-blue-600 font-light italic">
                                Information.
                            </span>
                        </h1>

                        <div className="max-w-xl space-y-8">
                            <p className="text-lg text-slate-500 leading-relaxed font-medium">
                                Dr. Jane Doe is a fictional sample physician. No real appointments or medical services are offered through this demo.
                            </p>

                            <div className="flex items-center space-x-8">
                                <div className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-slate-900">
                                    <FiCheckCircle className="text-blue-600" />
                                    <span>Sample Content</span>
                                </div>
                                <div className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-slate-900">
                                    <FiAward className="text-blue-600" />
                                    <span>No Real Clinic</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Column 2 */}
                    <motion.div
                        className="lg:col-span-5"
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className="relative">
                            <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-blue-600" />
                            <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-slate-200" />

                            <div className="bg-slate-900 text-white p-4 rounded-sm shadow-2xl">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center space-x-3">
                                        <FiActivity className="text-blue-400" />
                                        <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em]">
                                            Demo Profile
                                        </h3>
                                    </div>
                                    <div className="flex items-center space-x-2 px-2 py-1 bg-blue-500/10 border border-blue-500/20 rounded text-[9px] font-bold text-blue-400 uppercase">
                                        <FiZap className="animate-pulse" />
                                        <span>Illustrative</span>
                                    </div>
                                </div>

                                <Stats />
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    )
}
