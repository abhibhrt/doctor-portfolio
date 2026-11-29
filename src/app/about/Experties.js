'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { FiArrowRight, FiActivity } from 'react-icons/fi'

export default function Expertise({ items = [] }) {
    return (
        <section className='py-24 bg-white border-t border-slate-100'>
            <div className='max-w-7xl mx-auto px-6 lg:px-8'>
                
                {/* Institutional Header */}
                <motion.div
                    className='mb-20 text-left lg:flex lg:items-end lg:justify-between'
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="max-w-2xl">
                        <div className='flex items-center space-x-3 mb-4'>
                            <FiActivity className='text-blue-600' />
                            <span className='text-[11px] font-bold text-slate-400 uppercase tracking-[0.3em]'>
                                Sample Services
                            </span>
                        </div>
                        <h2 className='text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight'>
                            General Care <span className="font-light italic text-blue-600">Information.</span>
                        </h2>
                    </div>
                    <p className='mt-6 lg:mt-0 text-slate-500 max-w-sm text-xs font-bold uppercase tracking-widest leading-relaxed opacity-70'>
                        These sample descriptions are placeholders. Confirm actual services with the provider before publishing.
                    </p>
                </motion.div>

                {/* Structured Expertise Grid */}
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-slate-200'>
                    {items.map((skill, index) => (
                        <motion.article
                            key={index}
                            className='bg-white p-10 border-r border-b border-slate-200 group hover:bg-slate-50 transition-all duration-500 relative overflow-hidden'
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05, duration: 0.5 }}
                        >
                            {/* Technical Index Number */}
                            <div className="absolute top-6 right-8 text-[10px] font-black text-slate-100 group-hover:text-blue-100 transition-colors">
                                PRTCL-0{index + 1}
                            </div>

                            <div className='text-3xl text-slate-300 group-hover:text-blue-600 transition-colors duration-300 mb-8'>
                                {skill.icon}
                            </div>

                            <h3 className='text-sm font-bold text-slate-900 mb-4 uppercase tracking-[0.15em]'>
                                {skill.title}
                            </h3>
                            
                            <p className='text-xs text-slate-500 leading-relaxed font-medium mb-8 min-h-[60px]'>
                                {skill.description}
                            </p>

                            <Link
                                href={`/info/${skill.url}`}
                                className='inline-flex items-center text-[10px] font-bold text-blue-600 uppercase tracking-[0.2em] group/link'
                            >
                                View Sample Details 
                                <FiArrowRight className="ml-2 group-hover/link:translate-x-1 transition-transform" />
                            </Link>

                            {/* Interaction Accent */}
                            <div className="absolute bottom-0 left-0 h-1 w-0 bg-blue-600 group-hover:w-full transition-all duration-500" />
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    )
}