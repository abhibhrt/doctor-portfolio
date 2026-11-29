'use client';
import { motion } from 'framer-motion';
import { FiGlobe, FiClock, FiExternalLink, FiDatabase } from 'react-icons/fi';

/**
 * Institutional Header System
 * Clean vertical reveal to maintain surgical precision.
 */
const headerEntrance = {
    hidden: { opacity: 0, y: -10 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.21, 0.6, 0.35, 1] }
    }
};

export default function WikiHeader({ data }) {
    // Formatting date for institutional standards (DD MMM YYYY)
    const formattedDate = data.timestamp
        ? new Date(data.timestamp).toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        })
        : 'N/A';

    return (
        <motion.div
            variants={headerEntrance}
            initial='hidden'
            animate='visible'
            className='bg-slate-50 border-b border-slate-200 py-8 px-8 md:px-12'
        >
            <div className='flex flex-col lg:flex-row lg:items-end justify-between gap-8'>

                <div className='flex flex-col md:flex-row md:items-center gap-6'>
                    {/* Data Source Badge */}
                    <div className='w-16 h-16 bg-white border border-slate-200 rounded-sm flex items-center justify-center shadow-sm flex-shrink-0'>
                        <FiDatabase className='text-blue-600 text-2xl' />
                    </div>

                    <div className='space-y-2'>
                        {/* Clinical Nomenclature Status */}
                        <div className='flex items-center space-x-2'>
                            <span className='w-2 h-2 bg-emerald-500 rounded-full' />
                            <span className='text-[10px] font-black uppercase tracking-[0.3em] text-slate-400'>
                                Verified Clinical Terminology
                            </span>
                        </div>

                        {/* Title: High-Density Typography */}
                        <h1 className='text-3xl md:text-5xl font-bold text-slate-900 tracking-tighter leading-none'>
                            {data.title}
                        </h1>

                        {/* Metadata Row */}
                        <div className='flex flex-wrap items-center gap-x-6 gap-y-2 pt-2'>
                            <div className='flex items-center gap-2 text-[11px] font-bold text-slate-500 uppercase tracking-widest'>
                                <FiGlobe className='text-blue-600' />
                                <span>Global Archive</span>
                            </div>

                            {data.timestamp && (
                                <div className='flex items-center gap-2 text-[11px] font-bold text-slate-500 uppercase tracking-widest'>
                                    <FiClock className='text-blue-600' />
                                    <span>Last Indexed: {formattedDate}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* External Action: Registry Style */}
                {data.content_urls?.desktop?.page && (
                    <motion.a
                        whileHover={{ y: -2 }}
                        whileTap={{ y: 0 }}
                        href={data.content_urls.desktop.page}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='inline-flex items-center justify-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-sm text-[10px] font-black uppercase tracking-[0.2em] hover:bg-blue-600 transition-all duration-500 shadow-xl shadow-slate-900/10'
                    >
                        <span>Full Documentation</span>
                        <FiExternalLink className='text-sm' />
                    </motion.a>
                )}
            </div>
        </motion.div>
    );
}