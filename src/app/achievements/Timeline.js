'use client'

import { motion } from 'framer-motion'
import { FiClock, FiActivity } from 'react-icons/fi'

export default function Timeline({ items = [] }) {
    if (items.length === 0) return null

    return (
        <section className='py-24 bg-white border-t border-slate-100'>
            <div className='max-w-5xl mx-auto px-6 lg:px-8'>

                {/* Institutional Header */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className='mb-20 text-center'
                >
                    <div className='flex items-center justify-center space-x-3 mb-4'>
                        <FiClock className='text-blue-600' />
                        <span className='text-[11px] font-bold text-slate-400 uppercase tracking-[0.3em]'>
                            Sample Profile
                        </span>
                    </div>
                    <h2 className='text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight'>
                        Professional <span className="font-light italic text-blue-600">Timeline.</span>
                    </h2>
                </motion.div>

                <div className='relative'>
                    {/* The Legacy Line */}
                    <div className='absolute left-0 md:left-8 top-0 h-full w-[1px] bg-slate-200' />

                    <div className='space-y-16'>
                        {items.map((award, index) => (
                            <motion.div
                                key={index}
                                className='relative pl-10 md:pl-24'
                                initial={{ opacity: 0, x: -10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                            >
                                {/* Technical Indicator */}
                                <div className='absolute left-[-4px] md:left-[28px] top-2 w-2 h-2 rounded-full bg-blue-600 ring-4 ring-white shadow-sm z-10' />

                                <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-12">
                                    {/* Year Column */}
                                    <div className='flex-shrink-0 md:w-20'>
                                        <div className='text-xl font-black text-slate-900 tracking-tighter leading-none'>
                                            {award.year}
                                        </div>
                                        <div className='text-[10px] font-bold text-blue-600 uppercase tracking-widest mt-1'>
                                            {award.category}
                                        </div>
                                    </div>

                                    {/* Content Block */}
                                    <div className='flex-1 border-l border-slate-100 pl-6 md:pl-10'>
                                        <div className="flex items-center space-x-3 mb-3">
                                            <span className="p-1.5 bg-slate-50 text-slate-400 rounded-sm">
                                                {award.icon}
                                            </span>
                                            <h3 className='font-bold text-slate-900 text-sm uppercase tracking-wider'>
                                                {award.title}
                                            </h3>
                                        </div>
                                        <p className='text-xs text-slate-500 font-medium leading-relaxed max-w-2xl'>
                                            {award.description}
                                        </p>
                                    </div>
                                </div>

                                {/* Bottom Accent Line */}
                                <div className="absolute bottom-[-32px] left-10 md:left-24 right-0 h-[1px] bg-slate-50" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}