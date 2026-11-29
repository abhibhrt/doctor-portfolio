'use client'

import { motion } from 'framer-motion'
import { FiBriefcase, FiCheckCircle, FiShield, FiGlobe } from 'react-icons/fi'

export default function LeadershipCertifications({ leadership = [], certifications = [] }) {
    if (leadership.length === 0 && certifications.length === 0) return null

    return (
        <section className='py-24 bg-white border-t border-slate-100'>
            <div className='max-w-7xl mx-auto px-6 lg:px-8'>
                <div className='grid grid-cols-1 lg:grid-cols-2 gap-16'>

                    {/* Leadership: Administrative Authority */}
                    <motion.div
                        initial={{ opacity: 0, x: -15 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className='flex items-center space-x-3 mb-10'>
                            <FiBriefcase className='text-blue-600' />
                            <h2 className='text-[11px] font-bold text-slate-400 uppercase tracking-[0.3em]'>
                                Governance & Leadership
                            </h2>
                        </div>

                        <div className='space-y-1'>
                            {leadership.map((role, i) => (
                                <motion.div
                                    key={i}
                                    className='group relative bg-white p-6 border-b border-slate-100 hover:bg-slate-50 transition-colors duration-300'
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.05 }}
                                >
                                    <div className='flex items-start justify-between'>
                                        <div className='flex-1 pr-4'>
                                            <h3 className='font-bold text-slate-900 text-sm uppercase tracking-wider group-hover:text-blue-600 transition-colors'>
                                                {role.role}
                                            </h3>
                                            <p className='text-xs text-slate-500 font-medium mt-1 uppercase tracking-tighter opacity-70'>
                                                {role.organization}
                                            </p>
                                        </div>
                                        <div className='text-[10px] font-black text-slate-300 group-hover:text-slate-500 transition-colors whitespace-nowrap pt-1'>
                                            {role.period}
                                        </div>
                                    </div>
                                    {/* Interaction bar */}
                                    <div className="absolute left-0 top-0 h-full w-1 bg-blue-600 scale-y-0 group-hover:scale-y-100 transition-transform duration-300" />
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Certifications: Technical Qualifications */}
                    <motion.div
                        initial={{ opacity: 0, x: 15 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className='flex items-center space-x-3 mb-10'>
                            <FiShield className='text-blue-600' />
                            <h2 className='text-[11px] font-bold text-slate-400 uppercase tracking-[0.3em]'>
                                Board Certifications
                            </h2>
                        </div>

                        <div className='grid grid-cols-1 gap-4'>
                            {certifications.map((cert, i) => (
                                <motion.div
                                    key={i}
                                    className='flex items-center space-x-5 p-5 border border-slate-100 rounded-sm bg-slate-50/50 hover:border-blue-200 hover:bg-white transition-all duration-300'
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.05 }}
                                >
                                    <div className='text-xl text-blue-600/40 group-hover:text-blue-600 transition-colors'>
                                        <FiCheckCircle />
                                    </div>
                                    <div>
                                        <h3 className='font-bold text-slate-900 text-[11px] uppercase tracking-[0.15em]'>
                                            {cert.name}
                                        </h3>
                                        <p className='text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5'>
                                            {cert.institution}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}