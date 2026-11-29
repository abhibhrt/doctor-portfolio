'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiAward, FiCalendar, FiPhone, FiMapPin, FiActivity } from 'react-icons/fi';

/**
 * Institutional Motion System: 
 * Using a more restrained 'y' offset for a grounded, authoritative entrance.
 */
const institutionalEntrance = {
    hidden: { opacity: 0, y: 10 },
    visible: (i = 1) => ({
        opacity: 1,
        y: 0,
        transition: { 
            delay: i * 0.1, 
            duration: 0.7, 
            ease: [0.21, 0.6, 0.35, 1] 
        }
    })
};

export default function HeroSection({ refProp }) {
    return (
        <section
            ref={refProp}
            className='min-h-[90vh] bg-white relative overflow-hidden flex items-center border-b border-slate-100'
        >
            {/* Structural Background Detail */}
            <div className='absolute top-0 right-0 w-1/2 h-full bg-slate-50 -skew-x-12 translate-x-1/3 z-0' />
            <div className='absolute top-1/4 left-0 w-64 h-px bg-slate-100 z-0' />

            <div className='relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24'>
                <div className='grid grid-cols-1 lg:grid-cols-12 gap-16 items-center'>

                    {/* Right: Clinical Information (Ordered 1st for SEO/Readability) */}
                    <div className='lg:col-span-7 space-y-10 order-2 lg:order-1 text-center lg:text-left'>
                        <motion.div
                            variants={institutionalEntrance}
                            initial="hidden"
                            animate="visible"
                            className="space-y-6"
                        >
                            <div className='flex items-center justify-center lg:justify-start space-x-3 mb-4'>
                                <FiActivity className='text-blue-600' />
                                <span className='text-[10px] font-black tracking-[0.4em] text-blue-600 uppercase'>
                                    Fictional Sample Physician Profile
                                </span>
                            </div>

                            <h1 className='text-[clamp(2.5rem,6vw,4.5rem)] font-bold text-slate-900 leading-[0.95] tracking-tighter'>
                                Dr. Jane Doe
                            </h1>

                            <div className='flex flex-col space-y-2'>
                                <p className='text-xl md:text-2xl text-slate-700 font-bold tracking-tight'>
                                    Family Medicine • Sample Role
                                </p>
                                <p className='text-base md:text-lg text-slate-400 font-medium italic border-l-2 border-blue-600 pl-4 lg:inline-block'>
                                    Fictional physician profile • Credentials not listed
                                </p>
                            </div>

                            <p className='text-base text-slate-500 max-w-xl leading-relaxed mx-auto lg:mx-0 font-medium'>
                                This is a fictional sample physician portfolio. The biography, role, services, and practice details are placeholders and do not represent a real doctor or clinic.
                            </p>
                        </motion.div>

                        {/* High-Contrast Action Buttons */}
                        <motion.div
                            variants={institutionalEntrance}
                            custom={3}
                            initial="hidden"
                            animate="visible"
                            className='flex flex-col sm:flex-row gap-4 pt-4'
                        >
                            <Link
                                href='/appointment'
                                className='group relative cursor-pointer inline-flex items-center justify-center px-10 py-5 bg-slate-900 text-white text-[11px] font-black uppercase tracking-[0.2em] rounded-sm hover:bg-blue-600 transition-all duration-500 overflow-hidden'
                            >
                                <span className="relative z-10 flex items-center">
                                    <FiCalendar className='mr-3 text-sm' />
                                    View Sample Appointment Info
                                </span>
                                <div className="absolute inset-0 bg-blue-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                            </Link>

                            <Link
                                href='/contact'
                                className='cursor-pointer inline-flex items-center justify-center px-10 py-5 border border-slate-200 text-slate-900 text-[11px] font-black uppercase tracking-[0.2em] rounded-sm hover:bg-slate-50 transition-all'
                            >
                                <FiPhone className='mr-3 text-sm' />
                                Practice Information
                            </Link>
                        </motion.div>

                        {/* Location Tag */}
                        <motion.div variants={institutionalEntrance} custom={4} initial="hidden" animate="visible" className="pt-4">
                            <div className='inline-flex items-center py-2 px-4 bg-slate-50 border border-slate-100 rounded-full text-[9px] font-black text-slate-400 tracking-[0.25em] uppercase'>
                                <FiMapPin className='mr-2 text-blue-600' />
                                Demo Profile • No Real Practice Location
                            </div>
                        </motion.div>
                    </div>

                    {/* Left: Professional Portrait Container */}
                    <motion.div
                        className='lg:col-span-5 relative flex justify-center order-1 lg:order-2'
                        initial='hidden'
                        whileInView='visible'
                        viewport={{ once: true }}
                        variants={institutionalEntrance}
                        custom={2}
                    >
                        <div className='relative'>
                            {/* Technical Frame */}
                            <div className='relative w-80 h-80 md:w-[450px] md:h-[550px] bg-slate-100 rounded-sm overflow-hidden border border-slate-200'>
                                <img
                                    src='https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=85'
                                    alt='Illustrative stock photo of a healthcare professional; not Dr. Jane Doe'
                                    className='w-full h-full object-cover grayscale-[0.1] hover:grayscale-0 transition-all duration-1000'
                                />
                                
                                {/* Image scanline effect */}
                                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent h-1/2 w-full animate-pulse pointer-events-none" />
                            </div>

                            {/* Stat Badge: Medical Data Style */}
                            <div className='absolute -bottom-10 -left-10 bg-white border border-slate-100 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.1)] rounded-sm'>
                                <div className='text-4xl font-black text-slate-900 tracking-tighter'>DEMO</div>
                                <div className='text-[9px] font-black uppercase tracking-[0.3em] text-slate-400 mt-2 border-t border-slate-100 pt-2'>
                                    Fictional Sample<br />Physician
                                </div>
                            </div>

                            {/* Accreditation Seal */}
                            <div className='absolute -top-6 -right-6 bg-emerald-50 text-emerald-700 px-5 py-3 border border-emerald-100 rounded-sm text-[10px] font-black tracking-[0.2em] flex items-center gap-3 shadow-xl backdrop-blur-sm'>
                                <div className='w-2 h-2 bg-emerald-500 rounded-full animate-pulse' />
                                FICTIONAL DEMO PROFILE
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}