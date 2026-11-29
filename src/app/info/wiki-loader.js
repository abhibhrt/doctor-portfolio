'use client';
import { motion } from 'framer-motion';
import { FiActivity, FiCpu } from 'react-icons/fi';

/**
 * Institutional Scanning System
 * Uses a horizontal progress-pulse instead of a standard spinner.
 */
export default function WikiLoader({ topic }) {
    return (
        <div className='min-h-screen bg-white flex flex-col items-center justify-center p-8 overflow-hidden'>
            {/* Background Medical Grid Accent */}
            <div className='absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none' />

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className='relative z-10 w-full max-w-md'
            >
                {/* Clinical Header State */}
                <div className='flex items-center justify-between mb-4'>
                    <div className='flex items-center gap-3'>
                        <FiCpu className='text-blue-600 animate-pulse' />
                        <span className='text-[10px] font-black uppercase tracking-[0.4em] text-slate-900'>
                            Loading Sample Information
                        </span>
                    </div>
                    <span className='text-[10px] font-mono text-slate-400'>0x442_RETRV</span>
                </div>

                {/* The "Scanner" Bar */}
                <div className='h-[2px] w-full bg-slate-100 relative overflow-hidden mb-6'>
                    <motion.div
                        initial={{ left: '-100%' }}
                        animate={{ left: '100%' }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                        className='absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-blue-600 to-transparent'
                    />
                </div>

                {/* Topic Metadata */}
                <div className='space-y-2'>
                    <motion.h2
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className='text-[11px] font-black uppercase tracking-widest text-slate-400'
                    >
                        Querying Nomenclature:
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className='flex items-center gap-4'
                    >
                        <FiActivity className='text-blue-600 text-xl' />
                        <p className='text-2xl font-bold text-slate-900 tracking-tighter'>
                            {topic || 'Sample Profile'}
                        </p>
                    </motion.div>
                </div>

                {/* Simulated Data Stream */}
                <div className='mt-12 flex flex-col gap-2'>
                    {[1, 2, 3].map((i) => (
                        <motion.div
                            key={i}
                            initial={{ width: 0 }}
                            animate={{ width: ['0%', '100%', '100%'], opacity: [0, 1, 0] }}
                            transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                            className='h-px bg-slate-100 w-full'
                        />
                    ))}
                </div>
            </motion.div>

            {/* Subtle Footer Disclaimer */}
            <div className='absolute bottom-12 text-[9px] font-bold text-slate-300 uppercase tracking-[0.3em]'>
                Fictional Sample Profile • Demo Content Only
            </div>
        </div>
    );
}