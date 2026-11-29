'use client'

import { motion } from 'framer-motion'
import { FiCheckCircle, FiShield, FiHexagon, FiZap } from 'react-icons/fi'

export default function Features({ items = [] }) {
    return (
        <section className='py-24 bg-white border-y border-slate-100 overflow-hidden'>
            <div className='max-w-7xl mx-auto px-6 lg:px-8'>

                {/* Technical Header */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className='mb-24 relative'
                >
                    <div className="flex items-center space-x-3 mb-4">
                        <FiHexagon className="text-blue-600 animate-pulse" />
                        <h2 className='text-[11px] font-bold text-slate-400 uppercase tracking-[0.4em]'>
                            Sample Practice Information
                        </h2>
                    </div>
                    
                    <h3 className='text-3xl md:text-5xl font-bold text-slate-900 tracking-tight leading-[1.1]'>
                        Example Care <br />
                        <span className="font-light italic text-blue-600">Descriptions.</span>
                    </h3>
                </motion.div>

                {/* Features Pillars: Structured Grid */}
                <div className='grid grid-cols-1 md:grid-cols-3 gap-px bg-slate-100 border border-slate-100'>
                    {items.map((feature, index) => (
                        <motion.div
                            key={index}
                            className='relative group bg-white p-12 hover:bg-slate-50 transition-all duration-500'
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            {/* Technical Index */}
                            <span className="absolute top-8 right-8 text-[10px] font-black text-slate-100 group-hover:text-blue-100 transition-colors">
                                0{index + 1}
                            </span>

                            <div className='w-12 h-12 text-blue-600 mb-8 flex items-center justify-start'>
                                <div className="p-3 bg-blue-50 rounded-sm group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                                    {feature.icon || <FiCheckCircle size={24} />}
                                </div>
                            </div>

                            <h4 className='text-sm font-bold text-slate-900 mb-4 tracking-[0.1em] uppercase'>
                                {feature.title}
                            </h4>

                            <p className='text-xs text-slate-500 leading-relaxed font-medium group-hover:text-slate-700 transition-colors'>
                                {feature.description}
                            </p>

                            {/* Interaction Accent */}
                            <div className="absolute bottom-0 left-0 w-full h-1 bg-blue-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                        </motion.div>
                    ))}
                </div>

                {/* Sample Profile Ribbon */}
                <motion.div 
                    className='mt-24 border border-slate-900 bg-slate-900 p-1 rounded-sm'
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                >
                    <div className="bg-slate-900 border border-white/10 p-8 flex flex-wrap items-center justify-around gap-12">
                        <div className='flex items-center space-x-4'>
                            <FiShield className="text-blue-400 text-xl" />
                            <div>
                                <div className='text-[9px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-0.5'>Profile Status</div>
                                <div className='text-xs font-bold text-white tracking-widest'>FICTIONAL DEMO</div>
                            </div>
                        </div>

                        <div className="hidden md:block h-8 w-px bg-white/10" />

                        <div className='flex items-center space-x-4'>
                            <FiZap className="text-blue-400 text-xl" />
                            <div>
                                <div className='text-[9px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-0.5'>Service Details</div>
                                <div className='text-xs font-bold text-white tracking-widest'>TO BE CONFIRMED</div>
                            </div>
                        </div>

                        <div className="hidden md:block h-8 w-px bg-white/10" />

                        <div className='flex items-center space-x-4'>
                            <FiHexagon className="text-blue-400 text-xl" />
                            <div>
                                <div className='text-[9px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-0.5'>Credentials</div>
                                <div className='text-xs font-bold text-white tracking-widest'>NOT PROVIDED</div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}