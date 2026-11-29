'use client'

import { motion } from 'framer-motion'
import { FiPhoneCall, FiArrowRight, FiHeart } from 'react-icons/fi'

const fadeIn = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0 }
}

export default function Hero() {
    return (
        <section className='relative bg-white pb-16 pt-20 lg:pt-20 lg:pb-24 overflow-hidden border-b border-slate-100'>
            {/* Clinical Background Overlay */}
            <div className="absolute inset-0 opacity-[0.015] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l30 30-30 30L0 30z' fill='%23000' fill-rule='evenodd'/%3E%3C/svg%3E")` }}> </div>

            <div className='relative z-10 max-w-7xl mx-auto px-6 lg:px-8'>
                <div className='grid grid-cols-1 lg:grid-cols-12 gap-16 items-center'>

                    <motion.div
                        className='lg:col-span-8 space-y-10'
                        initial='hidden'
                        animate='visible'
                        variants={fadeIn}
                        transition={{ duration: 0.8 }}
                    >
                        {/* Sample Profile Badge */}
                        <div className='inline-flex items-center space-x-3'>
                            <div className="bg-slate-900 p-2 rounded-sm">
                                <FiHeart className='text-blue-400 text-xs' />
                            </div>
                            <span className='text-[10px] font-bold text-slate-500 uppercase tracking-[0.4em]'>
                                Sample Services • Fictional Profile
                            </span>
                        </div>

                        <div className="space-y-6">
                            <h1 className='text-4xl lg:text-5xl font-bold text-slate-900 leading-[1.1] tracking-tight'>
                                Primary <br /> <span className="text-blue-600 font-light italic">Care.</span>
                            </h1>
                            <p className="text-xl md:text-2xl text-slate-500 font-medium max-w-2xl leading-relaxed">
                                These general service descriptions are placeholders for a fictional sample physician profile. Confirm actual services and credentials before publication.
                            </p>
                        </div>

                        {/* Primary Action */}
                        <div className="pt-4">
                            <a href="/appointment" className="group inline-flex items-center space-x-4 text-slate-900 font-bold text-[11px] uppercase tracking-[0.3em] hover:text-blue-600 transition-colors">
                                <span>Explore Clinical Protocols</span>
                                <FiArrowRight className="group-hover:translate-x-2 transition-transform" />
                            </a>
                        </div>
                    </motion.div>

                    {/* Sample Information Card */}
                    <div className="hidden lg:block lg:col-span-4">
                        <motion.div
                            className="bg-slate-900 text-white p-12 rounded-sm relative shadow-2xl shadow-slate-200"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.3 }}
                        >
                            <div className="absolute top-0 right-0 p-6 opacity-10">
                                <FiPhoneCall size={80} />
                            </div>

                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-blue-400 mb-8">Demo Notice</h3>
                            <p className="text-sm text-slate-400 mb-10 leading-relaxed font-medium">
                                No real clinic, provider contact, or appointment service is connected to this sample profile.
                            </p>

                            <div className="space-y-4">
                                <a href="/contact" className="block text-center border border-white/20 hover:bg-white hover:text-slate-900 py-5 rounded-sm font-bold text-[10px] uppercase tracking-[0.3em] transition-all duration-500">
                                    View Practice Information
                                </a>
                                <div className="text-center">
                                    <span className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">
                                        Fictional Demo Profile
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    )
}