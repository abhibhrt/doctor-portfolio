'use client'

import { motion } from 'framer-motion'
import { FiBookOpen, FiActivity, FiAward, FiGlobe } from 'react-icons/fi'

export default function Qualifications({ items = [] }) {
    return (
        <section className='py-24 bg-white border-y border-slate-100 relative overflow-hidden'>
            {/* Minimalist Background Detail */}
            <div className="absolute left-0 top-0 w-full h-full opacity-[0.02] pointer-events-none flex items-center justify-center">
                <FiBookOpen className="text-[40rem] rotate-12" />
            </div>

            <div className='max-w-7xl mx-auto px-6 lg:px-8 relative z-10'>
                <motion.div
                    className='mb-16'
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className='flex items-center space-x-3 mb-4'>
                        <span className='h-px w-12 bg-blue-600'></span>
                        <span className='text-[11px] font-bold text-blue-600 uppercase tracking-[0.3em]'>
                            Profile Details
                        </span>
                    </div>
                    <h2 className='text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight mb-6'>
                        <span className="font-light italic">Credentials & Training.</span>
                    </h2>
                    <p className='text-slate-500 max-w-2xl text-sm leading-relaxed font-medium uppercase tracking-wider opacity-80'>
                        No credentials or training are claimed for this fictional sample profile. Add verified details before publishing.
                    </p>
                </motion.div>

                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border-l border-slate-200'>
                    {items.map((qual, index) => (
                        <motion.div
                            key={index}
                            className='relative p-10 border-r border-b border-slate-100 group hover:bg-slate-50/50 transition-colors duration-500'
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                        >
                            {/* Year Indicator Label */}
                            <div className="absolute top-0 right-0 p-4">
                                <span className="text-[10px] font-black text-slate-200 group-hover:text-blue-200 transition-colors tracking-tighter">
                                    {qual.year}
                                </span>
                            </div>

                            <div className='mb-6'>
                                <span className='text-2xl text-slate-300 group-hover:text-blue-600 transition-colors duration-300'>
                                    {qual.icon}
                                </span>
                            </div>

                            <div className="space-y-4">
                                <h3 className='text-sm font-bold text-slate-900 uppercase tracking-widest leading-snug'>
                                    {qual.degree}
                                </h3>
                                
                                <div className="space-y-1">
                                    <p className='text-[11px] font-bold text-blue-600 uppercase tracking-tighter'>
                                        Institution to be confirmed
                                    </p>
                                    <p className='text-xs text-slate-500 font-medium leading-relaxed'>
                                        {qual.institution}
                                    </p>
                                </div>
                            </div>

                            {/* Decorative Corner Notch */}
                            <div className="absolute bottom-0 left-0 h-1 w-0 bg-blue-600 group-hover:w-full transition-all duration-700" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}