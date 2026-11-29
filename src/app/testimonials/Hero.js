'use client'

import { motion } from 'framer-motion'
import { FiUsers, FiBarChart2 } from 'react-icons/fi'

const fadeIn = {
    hidden: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0 }
}

export default function TestimonialHero() {
    return (
        <section className='relative bg-white pb-16 pt-20 lg:pt-20 lg:pb-24 overflow-hidden border-b border-slate-100'>
            {/* Background Architecture: Clinical Grid Pattern */}
            <div className="absolute inset-0 opacity-[0.015] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l30 30-30 30L0 30z' fill='%23000' fill-rule='evenodd'/%3E%3C/svg%3E")` }}> </div>

            <div className='relative z-10 max-w-7xl mx-auto px-6 lg:px-8'>
                <div className='grid grid-cols-1 lg:grid-cols-12 gap-16 items-start'>

                    <motion.div
                        className='lg:col-span-7 space-y-10'
                        initial='hidden'
                        animate='visible'
                        variants={fadeIn}
                        transition={{ duration: 0.7 }}
                    >
                        {/* Institutional Badge */}
                        <div className='inline-flex items-center space-x-3'>
                            <div className="bg-slate-900 p-1.5 rounded-sm">
                                <FiUsers className='text-blue-400 text-xs' />
                            </div>
                            <span className='text-[11px] font-bold text-slate-500 uppercase tracking-[0.3em]'>
                                Fictional Sample Profile
                            </span>
                        </div>

                        <div className="space-y-6">
                            <h1 className='text-4xl lg:text-5xl font-bold text-slate-900 leading-[1.1] tracking-tight'>
                                Patient Stories <br /> <span className="text-blue-600 font-light italic">Not Provided.</span>
                            </h1>
                            <p className='text-lg text-slate-500 font-medium leading-relaxed max-w-2xl'>
                                This demo does not include real patient reviews or outcomes. Add testimonials only with appropriate permission and verification.
                            </p>
                        </div>

                        <div className="flex items-center space-x-8">
                            <span className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">
                                No real clinic or provider is represented
                            </span>
                        </div>
                    </motion.div>

                    {/* Stats Data Ledger */}
                    <div className="lg:col-span-5 w-full">
                        <motion.div 
                            className="bg-slate-50 border border-slate-200 p-10 relative"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <div className="absolute top-0 right-0 p-4">
                                <FiBarChart2 className="text-slate-200 text-3xl" />
                            </div>

                            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-600 mb-10 pb-2 border-b border-blue-100 inline-block">
                                Sample Content
                            </h3>

                            <div className="grid grid-cols-1 gap-8">
                                <div className="flex items-end justify-between">
                                    <div>
                                        <div className="text-2xl font-black text-slate-900 tracking-tighter">No reviews</div>
                                        <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mt-1">Testimonials have not been provided</div>
                                    </div>
                                </div>

                                <div className="w-full h-px bg-slate-200"></div>

                                <div className="flex items-end justify-between">
                                    <div>
                                        <div className="text-2xl font-black text-slate-900 tracking-tighter">No outcomes</div>
                                        <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mt-1">No clinical claims are made</div>
                                    </div>
                                </div>
                            </div>

                            {/* Verification Footer */}
                            <div className="mt-10 pt-6 border-t border-slate-200">
                                <p className="text-[9px] text-slate-400 leading-relaxed uppercase tracking-tighter">
                                    This fictional demo does not publish patient data or performance metrics.
                                </p>
                            </div>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    )
}