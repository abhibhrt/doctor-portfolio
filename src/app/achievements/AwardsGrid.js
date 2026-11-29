'use client'

import { motion } from 'framer-motion'
import { FiCheckSquare, FiAward, FiStar } from 'react-icons/fi'

export default function AwardsGrid({ items = [] }) {
    const featured = items.filter((a) => a.featured)

    return (
        <section className='py-24 bg-white border-b border-slate-100'>
            <div className='max-w-7xl mx-auto px-6 lg:px-8'>

                {/* Technical Header */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className='mb-20'
                >
                    <div className='flex items-center space-x-3 mb-4'>
                        <FiCheckSquare className='text-blue-600' />
                        <span className='text-[11px] font-bold text-slate-400 uppercase tracking-[0.3em]'>
                            Recognition
                        </span>
                    </div>
                    <h2 className='text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight'>
                        <span className="font-light italic">Awards & Recognition.</span>
                    </h2>
                </motion.div>

                {featured.length === 0 && (
                    <p className="border border-slate-100 p-8 text-sm text-slate-500">
                        No awards are listed for this fictional profile. Add only recognitions that can be verified.
                    </p>
                )}
                <div className='space-y-4'>
                    {featured.map((award, index) => (
                        <motion.article
                            key={index}
                            className='group relative flex flex-col md:flex-row items-start md:items-center bg-white border border-slate-200 p-8 hover:bg-slate-50 transition-all duration-500'
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.08, duration: 0.5 }}
                        >
                            {/* Year & Category Sidebar */}
                            <div className='flex md:flex-col items-center md:items-start space-x-4 md:space-x-0 md:w-48 flex-shrink-0 mb-6 md:mb-0'>
                                <div className='text-2xl font-black text-slate-900 tracking-tighter'>
                                    {award.year}
                                </div>
                                <div className='text-[9px] font-bold text-blue-600 uppercase tracking-[0.2em] mt-1'>
                                    {award.category}
                                </div>
                            </div>

                            {/* Award Detail */}
                            <div className='flex-1 md:pl-12 md:border-l border-slate-100'>
                                <div className='flex items-center space-x-3 mb-3'>
                                    <span className='text-blue-600 opacity-50 group-hover:opacity-100 transition-opacity'>
                                        <FiAward />
                                    </span>
                                    <h3 className='font-bold text-slate-900 text-lg uppercase tracking-tight group-hover:text-blue-600 transition-colors'>
                                        {award.title}
                                    </h3>
                                </div>
                                <p className='text-xs text-slate-500 font-medium leading-relaxed max-w-2xl'>
                                    {award.description}
                                </p>
                            </div>

                            {/* Corner Technical Tag */}
                            <div className="absolute top-4 right-6 hidden lg:block">
                                <div className="text-[9px] font-bold text-slate-200 uppercase tracking-widest group-hover:text-slate-400 transition-colors">
                                    RECORD_REF_{award.year}
                                </div>
                            </div>

                            {/* Interaction Accent */}
                            <div className="absolute left-0 top-0 h-full w-1 bg-blue-600 scale-y-0 group-hover:scale-y-100 transition-transform duration-500" />
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    )
}