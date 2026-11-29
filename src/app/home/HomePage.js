'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

// Component Imports
import HeroSection from './hero-section';
import ServicesSection from './services-section';

// Data Imports
import {
    stats,
    specialFeatures,
    services
} from '@/data/data-main';

export default function Home() {
    const [mounted, setMounted] = useState(false);

    // Global Institutional Motion Variants
    const institutionalFade = {
        hidden: { opacity: 0, y: 15 },
        visible: (i = 1) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: i * 0.1,
                duration: 0.6,
                ease: [0.21, 0.6, 0.35, 1]
            }
        })
    };

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return (
        <div className="min-h-screen bg-white flex items-center justify-center">
            <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                className="w-1 px-12 bg-slate-100 h-0.5 relative"
            >
                <motion.div 
                    className="absolute inset-0 bg-blue-600"
                    animate={{ left: ['0%', '100%'], width: ['0%', '100%', '0%'] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                />
            </motion.div>
        </div>
    );

    return (
        <main className="bg-white selection:bg-blue-600 selection:text-white">
            <HeroSection stats={stats} />

            {/* Primary Services Index */}
            <ServicesSection services={services} />

            {/* Institutional Strengths: The Quality Framework */}
            <section className="py-24 md:py-32 bg-slate-50 relative overflow-hidden">
                {/* Subtle Background Detail */}
                <div className="absolute top-0 right-0 w-1/2 h-full bg-white/40 skew-x-12 translate-x-1/4 pointer-events-none" />
                
                <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={institutionalFade}
                        className="max-w-4xl mb-20"
                    >
                        <div className="flex items-center space-x-4 mb-6">
                            <span className="h-px w-12 bg-blue-600" />
                            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-600">
                                Sample Practice Approach
                            </span>
                        </div>

                        <h2 className="text-4xl md:text-6xl font-bold text-slate-900 tracking-tighter leading-none mb-10">
                            Thoughtful Care. <br />
                            <span className="font-light italic text-slate-400 underline decoration-blue-600/30 underline-offset-8">
                                Clear Information.
                            </span>
                        </h2>

                        <p className="text-lg text-slate-500 max-w-2xl leading-relaxed font-medium">
                            This fictional demo includes sample content only. Replace it with accurate, reviewed information about the real practice before publishing.
                        </p>
                    </motion.div>

                    {/* Features Grid: High-Contrast Audit Style */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-slate-200 border border-slate-200 overflow-hidden">
                        {specialFeatures.map((feature, i) => (
                            <motion.div
                                key={i}
                                custom={i}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={institutionalFade}
                                className="group bg-white p-12 hover:bg-slate-900 transition-all duration-500 cursor-default"
                            >
                                <div className="mb-12 text-3xl text-blue-600 group-hover:scale-110 transition-transform duration-500">
                                    {feature.icon}
                                </div>

                                <h4 className="text-[12px] font-black text-slate-900 group-hover:text-white mb-6 tracking-[0.2em] uppercase transition-colors">
                                    {feature.title}
                                </h4>

                                <p className="text-sm text-slate-500 group-hover:text-slate-400 leading-relaxed font-medium transition-colors">
                                    {feature.description}
                                </p>
                                
                                <div className="mt-10 h-1 w-8 bg-slate-100 group-hover:bg-blue-600 group-hover:w-full transition-all duration-700" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

        </main>
    );
}