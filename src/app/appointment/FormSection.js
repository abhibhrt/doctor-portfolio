'use client'

import { motion } from 'framer-motion'
import { FiInfo, FiShield } from 'react-icons/fi'

export default function FormSection() {
    return (
        <section className='py-24 bg-white border-t border-slate-100'>
            <div className='max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-16'>
                <motion.div
                    className='lg:col-span-7 border border-slate-200 shadow-sm overflow-hidden'
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className='bg-slate-900 p-8 text-center'>
                        <FiInfo className='text-blue-400 text-xl mx-auto mb-4' />
                        <p className='text-[10px] font-bold text-blue-400 uppercase tracking-[0.3em] mb-3'>
                            Demo Only
                        </p>
                        <h2 className='text-2xl font-bold text-white tracking-tight'>
                            Appointments are not available
                        </h2>
                    </div>
                    <div className='p-8 md:p-10 space-y-5'>
                        <p className='text-sm text-slate-600 leading-relaxed'>
                            This is a fictional sample physician profile. There is no real clinic or provider behind this page, so appointment requests are disabled.
                        </p>
                        <p className='text-sm font-bold text-slate-800 leading-relaxed'>
                            Please do not enter or send personal, contact, or health information.
                        </p>
                    </div>
                </motion.div>

                <motion.div
                    className='lg:col-span-5 space-y-8'
                    initial={{ opacity: 0, x: 15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                >
                    <div className='border border-slate-200 p-8 bg-white'>
                        <div className='flex items-center space-x-3 mb-6'>
                            <FiShield className='text-blue-600 text-lg' />
                            <h3 className='text-[11px] font-bold text-slate-500 uppercase tracking-[0.2em]'>
                                Profile Information
                            </h3>
                        </div>
                        <p className='text-sm font-bold text-slate-900 uppercase tracking-tight'>Dr. Jane Doe</p>
                        <p className='text-xs text-slate-500 font-medium leading-relaxed mt-2'>
                            Fictional sample physician<br />
                            Credentials and practice details not provided
                        </p>
                    </div>

                    <div className='p-8 bg-slate-900 text-white'>
                        <h3 className='text-[10px] font-bold uppercase tracking-[0.3em] text-blue-400 mb-5'>
                            Before Publishing
                        </h3>
                        <p className='text-xs font-medium text-slate-300 leading-relaxed'>
                            Replace the placeholder profile with information verified by the real provider, and connect an appointment service only after privacy and security requirements are in place.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
