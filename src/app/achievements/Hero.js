'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { FiAward, FiShield, FiArrowRight } from 'react-icons/fi'

const fadeIn = { hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }

export default function AwardsHero() {
    return (
        <section className="relative bg-white pb-16 pt-20 lg:pt-20 lg:pb-24 overflow-hidden border-b border-slate-100">

            {/* Structural Background Element */}
            <div
                className="absolute inset-0 opacity-[0.015] pointer-events-none"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l30 30-30 30L0 30z' fill='%23000' fill-rule='evenodd'/%3E%3C/svg%3E")`
                }}
            />

            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
                <div className="max-w-4xl">
                    <motion.div
                        className="space-y-8"
                        initial="hidden"
                        animate="visible"
                        variants={fadeIn}
                        transition={{ duration: 0.7 }}
                    >
                        {/* Badge */}
                        <div className="inline-flex items-center space-x-3">
                            <div className="p-2 bg-slate-900 rounded-sm">
                                <FiAward className="text-blue-400 text-xs" />
                            </div>
                            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.3em]">
                                Sample Recognition Section
                            </span>
                        </div>

                        {/* Heading */}
                        <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 leading-[1.1] tracking-tight">
                            Awards & <br />
                            <span className="text-blue-600 font-light italic">
                                Recognition.
                            </span>
                        </h1>

                        {/* Description */}
                        <p className="text-lg text-slate-500 leading-relaxed max-w-2xl">
                            No awards, leadership roles, or professional recognitions are claimed for this fictional sample profile. Verified details can be added before publication.
                        </p>

                        {/* CTA */}
                        <div className="pt-6 flex flex-col sm:flex-row items-center gap-6">
                            <Link
                                href="/about"
                                className="group relative inline-flex items-center justify-center px-10 py-4 bg-blue-600 text-white font-bold text-[11px] uppercase tracking-[0.2em] rounded-sm transition-all duration-300 hover:bg-slate-900 shadow-xl shadow-blue-500/10"
                            >
                                <span className="relative z-10 flex items-center">
                                    View Sample Profile
                                    <FiArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" />
                                </span>
                            </Link>

                            <div className="hidden sm:flex items-center space-x-4 border-l border-slate-200 pl-6">
                                <FiShield className="text-blue-600" />
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                    Fictional Demo <br /> No awards listed
                                </span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Background Structural Accent */}
            <div className="absolute bottom-0 right-0 w-1/4 h-1/2 bg-slate-50 -z-10 skew-x-12 translate-x-20" />
        </section>
    )
}
