'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiChevronRight, FiMaximize2 } from 'react-icons/fi';

/**
 * Institutional Motion System
 * Controlled 'y' offset and precise duration to ensure a calm, medical-grade transition.
 */
const standardFade = {
    hidden: { opacity: 0, y: 12 },
    visible: (i = 1) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: i * 0.08,
            duration: 0.5,
            ease: [0.21, 0.6, 0.35, 1] // Custom clinical easing
        }
    })
};

export default function ServicesSection({ services }) {
    // Utility: Standardized URL formatting for clinical pathways
    const formatUrl = (title) => title.toLowerCase().replace(/\s+/g, '-');

    return (
        <section className='bg-white py-24 border-t border-slate-100 overflow-hidden'>
            <div className='max-w-7xl mx-auto px-6 lg:px-8'>

                {/* Technical Header */}
                <motion.header
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={standardFade}
                    className='max-w-4xl mb-24'
                >
                    <div className='flex items-center space-x-3 mb-6'>
                        <div className='w-1 h-1 bg-blue-600 rounded-full' />
                        <span className='text-[10px] font-black tracking-[0.4em] text-slate-400 uppercase'>
                            Fictional Sample Profile
                        </span>
                    </div>

                    <h2 className='text-4xl md:text-6xl font-bold text-slate-900 tracking-tighter leading-[1.05] mb-10'>
                        Sample Services & <br />
                        <span className='font-light italic text-blue-600'>Care Information.</span>
                    </h2>

                    <p className='text-lg text-slate-500 max-w-2xl leading-relaxed font-medium border-l border-slate-200 pl-8'>
                        These general service descriptions are placeholders. Confirm actual services with the provider before publishing.
                    </p>
                </motion.header>

                {/* Clinical Protocol Grid */}
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-100 border border-slate-100'>
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={standardFade}
                            custom={index}
                            className='group bg-white p-10 flex flex-col items-start transition-all duration-500 hover:bg-slate-50 relative'
                        >
                            {/* Protocol Index Number */}
                            <span className="absolute top-10 right-10 text-[9px] font-black text-slate-200 group-hover:text-blue-200 transition-colors">
                                PRT-0{index + 1}
                            </span>

                            <div className='mb-10 p-3 bg-slate-50 text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 rounded-sm'>
                                <div className='text-xl'>
                                    {service.icon}
                                </div>
                            </div>

                            <h3 className='text-[12px] font-black text-slate-900 mb-4 tracking-[0.15em] uppercase'>
                                {service.title}
                            </h3>

                            <p className='text-xs text-slate-500 mb-10 leading-relaxed font-medium group-hover:text-slate-600 transition-colors'>
                                {service.desc}
                            </p>

                            <Link
                                href={`/info/${formatUrl(service.url)}`}
                                className='mt-auto flex items-center text-[9px] font-black uppercase tracking-[0.25em] text-slate-400 group-hover:text-blue-600 transition-all'
                            >
                                <FiMaximize2 className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                                Sample Details 
                                <FiChevronRight className='ml-1' />
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}