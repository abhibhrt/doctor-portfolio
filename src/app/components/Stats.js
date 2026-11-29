'use client'

import { motion } from 'framer-motion'
import { stats } from '@/data/data-main'

export default function Stats() {
  return (
    <section className='py-12 bg-transparent'>
      <div className='max-w-7xl mx-auto'>
        {/* The Grid: Using gap-px to create surgical dividers */}
        <div className="grid gap-px bg-slate-200/50 border border-slate-200/50 grid-cols-[repeat(auto-fit,minmax(150px,1fr))]">

          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className='group bg-white p-8 transition-all duration-500 flex flex-col items-start'
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
            >
              {/* Clinical Icon: Minimalist & Uniform */}
              <div className='mb-6 text-blue-600 opacity-80 group-hover:opacity-100 transition-opacity'>
                <div className='text-xl md:text-2xl'>
                  {stat.icon}
                </div>
              </div>

              {/* Data Point */}
              <div className='space-y-1'>
                <div className='text-2xl md:text-3xl font-black text-slate-900 tracking-tighter'>
                  {stat.number}
                </div>
                
                {/* Descriptive Label */}
                <div className='text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] leading-tight'>
                  {stat.label}
                </div>
              </div>

              {/* Progress Indicator Accent */}
              <div className='mt-6 w-full h-0.5 bg-slate-50 relative overflow-hidden'>
                <motion.div 
                  className='absolute inset-0 bg-blue-600 origin-left'
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.5, duration: 0.8 }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}