'use client'

import { motion } from 'framer-motion'
import { FiStar, FiCheckCircle, FiFileText } from 'react-icons/fi'
import { FaQuoteLeft } from 'react-icons/fa'

export default function TestimonialsGrid({ items = [] }) {
    return (
        <section className='py-24 bg-white'>
            <div className='max-w-7xl mx-auto px-6 lg:px-8'>

                {/* Section Header: Clinical Results */}
                <motion.div
                    className='mb-20'
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className='flex items-center space-x-3 mb-4'>
                        <FiFileText className='text-blue-600' />
                        <span className='text-[11px] font-bold text-slate-400 uppercase tracking-[0.3em]'>
                            Sample Content
                        </span>
                    </div>
                    <h2 className='text-3xl md:text-4xl font-bold text-slate-900 tracking-tight'>
                        <span className='font-light italic'>Patient Stories.</span>
                    </h2>
                </motion.div>

                {items.length === 0 && (
                    <p className="border border-slate-100 p-8 text-sm text-slate-500">
                        No testimonials are included. Publish patient feedback only with their permission and after verifying its accuracy.
                    </p>
                )}

                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-100 border border-slate-100'>
                    {items.map((t, index) => (
                        <motion.article
                            key={t.id}
                            className='relative bg-white p-10 group hover:bg-slate-50 transition-colors duration-500 flex flex-col'
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05, duration: 0.5 }}
                        >
                            <div className='flex justify-between items-start mb-8'>
                                <div className='flex space-x-0.5 text-blue-600'>
                                    {[...Array(5)].map((_, i) => (
                                        <FiStar key={i} className='w-3 h-3' fill='currentColor' />
                                    ))}
                                </div>
                                <div className='flex items-center space-x-2 text-[9px] font-black uppercase tracking-[0.15em] text-slate-400 group-hover:text-blue-600 transition-colors'>
                                    <FiCheckCircle />
                                    <span>Verified Outcome</span>
                                </div>
                            </div>

                            <div className='relative mb-10'>
                                <FaQuoteLeft className='text-slate-100 text-3xl absolute -top-4 -left-2 -z-10' />
                                <p className='text-sm text-slate-600 leading-relaxed font-medium italic'>
                                    &quot;{t.content}&quot;
                                </p>
                            </div>

                            <div className='mt-auto pt-8 border-t border-slate-50 flex items-center justify-between'>
                                <div>
                                    <h4 className='text-[11px] font-bold text-slate-900 uppercase tracking-widest'>
                                        {t.name}
                                    </h4>
                                    <p className='text-[10px] text-slate-400 font-medium mt-0.5 uppercase tracking-tighter'>
                                        {t.location}
                                    </p>
                                </div>

                                <div className='text-right'>
                                    <div className='inline-block px-2 py-1 bg-slate-900 text-white text-[9px] font-bold uppercase tracking-tighter'>
                                        {t.treatment}
                                    </div>
                                </div>
                            </div>

                            <div className='absolute left-0 top-0 h-full w-1 bg-blue-600 scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top' />
                        </motion.article>
                    ))}
                </div>

                <div className='mt-12 flex items-center justify-center space-x-4 opacity-40'>
                    <div className='h-px w-8 bg-slate-300' />
                    <p className='text-[9px] text-slate-500 font-bold uppercase tracking-[0.3em]'>
                        Fictional demo • No real patient feedback included
                    </p>
                    <div className='h-px w-8 bg-slate-300' />
                </div>
            </div>
        </section>
    )
}
