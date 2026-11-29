'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { FiArrowRight, FiActivity, FiLayers } from 'react-icons/fi'

export default function ServicesGrid({ items = [] }) {
    return (
        <section className='py-24 bg-white'>
            <div className='max-w-7xl mx-auto px-6 lg:px-8'>

                {/* Technical Header */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className='max-w-3xl mb-20'
                >
                    <div className='flex items-center space-x-3 mb-4'>
                        <FiLayers className='text-blue-600' />
                        <span className='text-[10px] font-bold text-slate-400 uppercase tracking-[0.4em]'>
                            Clinical Specializations
                        </span>
                    </div>
                    <h3 className='text-4xl md:text-5xl font-bold text-slate-900 tracking-tighter leading-[1.1] mb-8'>
                        Advanced Protocols <br />
                        <span className='font-light italic text-blue-600'>                        & Wellness.</span>
                    </h3>
                    <p className='text-lg text-slate-500 font-medium leading-relaxed border-l-2 border-slate-100 pl-8'>
                        These sample service descriptions should be replaced with accurate information confirmed by the provider.
                    </p>
                </motion.div>

                {/* Services Grid: Dossier Style */}
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-100 border border-slate-100'>
                    {items.map((service, index) => (
                        <motion.article
                            key={index}
                            className='group relative bg-white p-10 hover:bg-slate-50 transition-all duration-500 flex flex-col h-full overflow-hidden'
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05, duration: 0.5 }}
                        >
                            {/* Medical Status Header */}
                            <div className='flex justify-between items-center mb-10'>
                                <div className='p-3 bg-slate-900 text-blue-400 rounded-sm group-hover:bg-blue-600 group-hover:text-white transition-all duration-500'>
                                    <div className='text-xl'>{service.icon}</div>
                                </div>
                                <div className='flex items-center space-x-2 text-[9px] font-black uppercase tracking-[0.2em] text-blue-600 bg-blue-50 px-3 py-1.5'>
                                    <FiActivity className="animate-pulse" />
                                    <span>Sample Service</span>
                                </div>
                            </div>

                            {/* Service Content */}
                            <h4 className='text-lg font-bold text-slate-900 mb-4 uppercase tracking-wider'>
                                {service.title}
                            </h4>

                            <p className='text-slate-500 text-xs leading-relaxed mb-8 flex-grow font-medium'>
                                {service.desc}
                            </p>

                            {/* Technical Features Chipset */}
                            <div className='flex flex-wrap gap-2 mb-10'>
                                {service.features.map((feature, idx) => (
                                    <span key={idx} className='text-[9px] font-bold text-slate-400 border border-slate-200 px-2 py-1 rounded-sm uppercase tracking-tighter group-hover:border-blue-200 group-hover:text-slate-600 transition-colors'>
                                        {feature}
                                    </span>
                                ))}
                            </div>

                            {/* Action: Link to Dossier */}
                            <div className='pt-8 border-t border-slate-50 mt-auto'>
                                <Link
                                    href={`/info/${service.url}`}
                                    className='group/link inline-flex items-center text-[10px] font-black uppercase tracking-[0.3em] text-slate-900 hover:text-blue-600 transition-all'
                                >
                                    View Service Details
                                    <FiArrowRight className="ml-3 transition-transform group-hover/link:translate-x-2" />
                                </Link>
                            </div>

                            {/* Hover Scanner Effect */}
                            <div className="absolute left-0 top-0 h-full w-1 bg-blue-600 scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-bottom" />
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    )
}