'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { FiImage, FiDatabase, FiTag, FiLayers } from 'react-icons/fi';

export default function WikiSidebar({ data, imageLoaded, setImageLoaded }) {
    return (
        <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className='space-y-8'
        >
            {/* Specimen Imaging Container */}
            {data.originalimage?.source && (
                <div className='relative group'>
                    <div className='bg-white p-3 border border-slate-200 shadow-sm rounded-sm'>
                        <div className='relative aspect-square overflow-hidden bg-slate-100 border border-slate-100'>
                            <AnimatePresence>
                                <motion.img
                                    key={data.originalimage.source}
                                    initial={{ opacity: 0, scale: 1.1 }}
                                    animate={{
                                        opacity: imageLoaded ? 1 : 0,
                                        scale: imageLoaded ? 1 : 1.1
                                    }}
                                    transition={{ duration: 0.8, ease: "easeOut" }}
                                    src={data.originalimage.source}
                                    alt={data.title}
                                    onLoad={() => setImageLoaded(true)}
                                    className='w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700'
                                />
                            </AnimatePresence>

                            {/* Laboratory Slide Overlay */}
                            <div className='absolute inset-0 border-[12px] border-white/10 pointer-events-none' />
                            
                            {!imageLoaded && (
                                <div className='absolute inset-0 flex flex-col items-center justify-center space-y-3'>
                                    <FiImage className='text-slate-300 text-2xl animate-pulse' />
                                    <span className='text-[9px] font-black uppercase tracking-widest text-slate-400'>Initializing Render</span>
                                </div>
                            )}
                        </div>
                        
                        {/* Image Metadata Caption */}
                        <div className='mt-3 flex items-center justify-between text-[8px] font-black uppercase tracking-tighter text-slate-400'>
                            <span>Visual Record ID: {data.pageid || '000'}</span>
                            <span>Resolution: {data.originalimage.width}x{data.originalimage.height}</span>
                        </div>
                    </div>
                </div>
            )}

            {/* Clinical Specifications Table */}
            <div className='bg-white border border-slate-200 rounded-sm overflow-hidden shadow-sm'>
                <div className='bg-slate-900 px-4 py-3'>
                    <h3 className='text-[10px] font-black text-white uppercase tracking-[0.3em] flex items-center'>
                        <FiDatabase className='mr-2 text-blue-400' /> Technical Specifications
                    </h3>
                </div>
                
                <div className='p-5 space-y-5'>
                    <div className='flex flex-col space-y-1.5'>
                        <div className='flex items-center text-[9px] font-black text-blue-600 uppercase tracking-widest'>
                            <FiTag className='mr-2' /> Nomenclature
                        </div>
                        <span className='text-sm font-bold text-slate-900'>{data.title}</span>
                    </div>

                    {data.description && (
                        <div className='flex flex-col space-y-1.5 pt-4 border-t border-slate-50'>
                            <div className='flex items-center text-[9px] font-black text-blue-600 uppercase tracking-widest'>
                                <FiLayers className='mr-2' /> Classification
                            </div>
                            <span className='text-sm font-medium text-slate-600 leading-tight'>
                                {data.description}
                            </span>
                        </div>
                    )}

                    <div className='flex flex-col space-y-1.5 pt-4 border-t border-slate-50'>
                        <div className='flex items-center text-[9px] font-black text-blue-600 uppercase tracking-widest'>
                            <FiDatabase className='mr-2' /> Archive Source
                        </div>
                        <span className='text-xs font-bold text-slate-400 uppercase tracking-widest italic'>
                            English Wikipedia Repository
                        </span>
                    </div>
                </div>

                {/* Status Bar */}
                <div className='bg-slate-50 px-5 py-3 border-t border-slate-100 flex items-center justify-between'>
                    <span className='text-[8px] font-black text-slate-400 uppercase'>Sync Status: Valid</span>
                    <div className='w-1.5 h-1.5 bg-emerald-500 rounded-full' />
                </div>
            </div>
        </motion.div>
    );
}