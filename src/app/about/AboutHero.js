// File: components/about/AboutHero.jsx
'use client'

import { motion } from 'framer-motion'
import { FiAward, FiClock, FiUser } from 'react-icons/fi'
import Stats from '../components/Stats'

const fadeIn = { hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }

export default function AboutHero() {
    return (
        <section className='relative bg-white pb-16 pt-20 lg:pt-20 lg:pb-24 overflow-hidden border-b border-slate-100'>
            {/* Structural Background Element */}
            <div className="absolute inset-0 opacity-[0.015] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l30 30-30 30L0 30z' fill='%23000' fill-rule='evenodd'/%3E%3C/svg%3E")` }}> </div>

            <div className='relative z-10 max-w-7xl mx-auto px-6 lg:px-8'>
                <div className='grid grid-cols-1 lg:grid-cols-12 gap-16 items-start'>

                    {/* Column 1: Clinical Authority */}
                    <motion.div
                        className='lg:col-span-7 space-y-8'
                        initial='hidden'
                        animate='visible'
                        variants={fadeIn}
                        transition={{ duration: 0.7 }}
                    >
                        <div className='inline-flex items-center space-x-3'>
                            <div className="p-2 bg-slate-900 rounded-sm">
                                <FiUser className='text-blue-400 text-xs' />
                            </div>
                            <span className='text-[11px] font-bold text-slate-500 uppercase tracking-[0.3em]'>
                                Fictional Sample Profile
                            </span>
                        </div>

                        <div className="space-y-6 max-w-2xl">
                            <h1 className='text-4xl lg:text-5xl font-bold text-slate-900 leading-[1.1] tracking-tight'>
                                Meet <span className="text-blue-600 font-light italic">Dr. Jane Doe.</span>
                            </h1>

                            <p className='text-lg text-slate-500 leading-relaxed'>
                                Dr. Jane Doe is a fictional physician identity created for this portfolio demo. This sample biography and practice information are placeholders and do not describe a real doctor or clinic.
                            </p>

                            <div className="flex flex-wrap gap-6 pt-4">
                                <div className="flex items-center space-x-2">
                                    <FiClock className="text-blue-600 text-sm" />
                                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Sample Profile</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <FiAward className="text-blue-600 text-sm" />
                                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Credentials Not Listed</span>
                                </div>
                            </div>
                        </div>

                        <div className="pt-8 border-t border-slate-100">
                            <Stats />
                        </div>
                    </motion.div>

                    {/* Column 2: Professional Profile */}
                    <motion.div
                        className='lg:col-span-5'
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className='relative group'>
                            {/* Technical Frame */}
                            <div className="absolute -inset-4 border border-slate-100 rounded-sm -z-10 group-hover:border-blue-100 transition-colors duration-500" />

                            <div className='bg-white p-2 shadow-2xl shadow-slate-200/50 border border-slate-200'>
                                <div className="relative aspect-[4/5] overflow-hidden bg-slate-100">
                                    <img
                                        src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=85"
                                        alt="Illustrative stock photo of a healthcare professional; not Dr. Jane Doe"
                                        className="absolute inset-0 w-full h-full object-cover transition-all duration-1000"
                                    />
                                    {/* Experience Overlay */}
                                    <div className="absolute bottom-0 left-0 right-0 bg-slate-900/90 backdrop-blur-md p-6 text-white">
                                        <p className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.2em] mb-1">Fictional Sample Physician</p>
                                        <h3 className="text-xl font-bold tracking-tight">Dr. Jane Doe</h3>
                                        <p className="text-xs text-slate-400 mt-1 uppercase tracking-widest">Illustrative stock image • Credentials not listed</p>
                                    </div>
                                </div>
                            </div>

                            {/* Verification Badge */}
                            <div className="absolute -top-6 -right-6 h-24 w-24 bg-blue-600 rounded-full flex items-center justify-center text-white p-4 shadow-xl border-4 border-white hidden lg:flex">
                                <div className="text-center">
                                    <p className="text-[10px] font-black leading-none mb-1">DEMO</p>
                                    <p className="text-[8px] font-bold uppercase leading-none opacity-80">Profile</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}