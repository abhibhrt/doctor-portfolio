'use client';
import { motion } from 'framer-motion';
import { FiFileText, FiInfo, FiExternalLink } from 'react-icons/fi';

/**
 * Institutional Content System
 * Uses a crisp, staggered reveal for long-form clinical text.
 */
const textBlockEntrance = {
    hidden: { opacity: 0, y: 10 },
    visible: (i = 1) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: i * 0.15,
            duration: 0.6,
            ease: [0.21, 0.6, 0.35, 1]
        }
    })
};

export default function WikiContent({ data }) {
    return (
        <motion.div
            initial="hidden"
            animate="visible"
            className='lg:col-span-2 space-y-12'
        >
            {/* Primary Clinical Abstract */}
            <motion.div variants={textBlockEntrance} custom={1} className="relative">
                <div className='flex items-center space-x-3 mb-6'>
                    <div className='bg-blue-600 p-2 rounded-sm'>
                        <FiFileText className='text-white text-sm' />
                    </div>
                    <h2 className='text-[11px] font-black uppercase tracking-[0.3em] text-slate-900'>
                        Clinical Abstract
                    </h2>
                </div>

                <div className='relative'>
                    {/* Decorative accent for authoritative text */}
                    <div className='absolute -left-6 top-0 bottom-0 w-1 bg-slate-100' />

                    <p className='text-l md:text-xl text-slate-800 leading-relaxed font-medium tracking-tight'>
                        {data.extract || 'No verified clinical description is currently available for this entry.'}
                    </p>
                </div>
            </motion.div>

            {/* Supplemental Information Section */}
            {data.description && (
                <motion.div
                    variants={textBlockEntrance}
                    custom={2}
                    className='bg-slate-50 border border-slate-200 p-8 rounded-sm relative overflow-hidden'
                >
                    {/* Background Detail */}
                    <FiInfo className='absolute -right-4 -bottom-4 text-9xl text-slate-100 pointer-events-none' />

                    <h3 className='text-xs font-black text-slate-900 mb-4 uppercase tracking-widest flex items-center'>
                        <span className='w-8 h-px bg-blue-600 mr-3' />
                        Contextual Overview
                    </h3>

                    <p className='text-slate-600 text-base leading-relaxed relative z-10'>
                        {data.description}
                    </p>
                </motion.div>
            )}

            {/* Citations / Source Verification */}
            <motion.div variants={textBlockEntrance} custom={3} className="pt-6 border-t border-slate-100">
                <div className='flex flex-wrap gap-6'>
                    <div className='flex flex-col'>
                        <span className='text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1'>Reference ID</span>
                        <span className='text-[11px] font-mono text-slate-900'>WIKI-{data.pageid || 'AUTH-PENDING'}</span>
                    </div>
                    <div className='flex flex-col'>
                        <span className='text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1'>Last Synced</span>
                        <span className='text-[11px] font-mono text-slate-900'>{new Date().toLocaleDateString('en-GB')}</span>
                    </div>
                    <a
                        href={`https://en.wikipedia.org/?curid=${data.pageid}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className='ml-auto flex items-center text-[10px] font-black text-blue-600 uppercase tracking-widest hover:text-slate-900 transition-colors'
                    >
                        View Full Clinical Archive <FiExternalLink className='ml-2' />
                    </a>
                </div>
            </motion.div>
        </motion.div>
    );
}