'use client';
import { motion } from 'framer-motion';
import { FiSearch, FiArrowLeft, FiAlertCircle } from 'react-icons/fi';

/**
 * Institutional Exception Layout
 * Uses a grounded, centered entrance to convey stability even during errors.
 */
export default function WikiError({ topic }) {
    return (
        <div className='min-h-screen bg-white flex flex-col items-center justify-center p-8 relative overflow-hidden'>
            {/* Background Structural Detail */}
            <div className='absolute top-0 left-0 w-full h-1 bg-slate-100' />

            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className='text-center max-w-lg'
            >
                {/* Clinical Warning Badge */}
                <div className='flex items-center justify-center space-x-2 mb-8'>
                    <FiAlertCircle className='text-slate-300' size={18} />
                    <span className='text-[10px] font-black uppercase tracking-[0.4em] text-slate-400'>
                        System Exception: 404_NULL_RECORD
                    </span>
                </div>

                {/* Technical Search Icon */}
                <div className='relative w-24 h-24 border border-slate-100 rounded-sm flex items-center justify-center mb-10 mx-auto bg-slate-50/50'>
                    <FiSearch className='text-slate-900 text-3xl' />
                    <div className='absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-4 border-white' />
                </div>

                <h2 className='text-3xl font-bold text-slate-900 tracking-tighter mb-4'>
                    Sample Entry Not Found
                </h2>

                <p className='text-slate-500 text-sm leading-relaxed mb-10 font-medium'>
                    The sample entry for <strong className='text-slate-900 font-bold'>&quot;{topic}&quot;</strong> could not be retrieved. This demo does not provide medical information.
                </p>

                {/* Institutional Action Button */}
                <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ y: 0 }}
                    onClick={() => window.history.back()}
                    className='group flex items-center justify-center space-x-3 mx-auto bg-slate-900 text-white px-10 py-4 rounded-sm text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-500 shadow-xl shadow-slate-900/10 hover:bg-blue-600'
                >
                    <FiArrowLeft className='text-sm transition-transform group-hover:-translate-x-1' />
                    <span>Return to Directory</span>
                </motion.button>
            </motion.div>

            {/* Verification Footer */}
            <div className='absolute bottom-12 border-t border-slate-50 pt-6 w-full max-w-xs text-center'>
                <p className='text-[9px] font-black text-slate-300 uppercase tracking-widest leading-loose'>
                    Fictional Sample Profile<br />
                    No Real Medical Services
                </p>
            </div>
        </div>
    );
}