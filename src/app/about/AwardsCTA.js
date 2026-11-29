'use client'

import { motion } from 'framer-motion'
import { FiAward, FiShield } from 'react-icons/fi'

export default function AwardsCTA({ awards = [] }) {
  return (
    <>
      <section className='py-24 bg-white relative overflow-hidden'>
        <div className='max-w-7xl mx-auto px-6 lg:px-8 relative z-10'>
          <motion.div
            className='mb-16'
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className='flex items-center space-x-3 mb-4'>
              <FiAward className='text-blue-600' />
              <span className='text-[11px] font-bold text-slate-400 uppercase tracking-[0.3em]'>
                Sample Recognition Section
              </span>
            </div>
            <h2 className='text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight'>
              <span className="font-light italic">Awards & Recognition.</span>
            </h2>
          </motion.div>

          {awards.length > 0 ? (
            <div className='grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-100 border border-slate-100'>
              {awards.map((award, index) => (
                <motion.div
                  key={index}
                  className='bg-white p-10 group hover:bg-slate-50 transition-colors duration-500 relative'
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <div className='flex items-start space-x-6'>
                    <div className='flex-shrink-0'>
                      <div className='w-12 h-12 border border-slate-200 rounded-sm flex items-center justify-center text-slate-400 group-hover:text-blue-600 group-hover:border-blue-200 transition-all duration-300'>
                        {award.icon}
                      </div>
                    </div>
                    <div className='flex-1'>
                      <span className='inline-block px-2 py-0.5 bg-slate-900 text-[10px] font-bold text-white uppercase tracking-tighter mb-4'>
                        {award.year}
                      </span>
                      <h3 className='text-sm font-bold text-slate-900 mb-2 uppercase tracking-widest leading-snug'>
                        {award.title}
                      </h3>
                      <p className='text-xs text-slate-500 font-medium tracking-wide uppercase opacity-70'>
                        {award.organization}
                      </p>
                    </div>
                  </div>
                  <div className="absolute left-0 top-0 h-full w-1 bg-blue-600 scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top" />
                </motion.div>
              ))}
            </div>
          ) : (
            <p className="border border-slate-100 p-8 text-sm text-slate-500">
              No awards are listed for this fictional profile. Add only recognitions that can be verified.
            </p>
          )}
        </div>
      </section>

      <motion.section
        className='py-24 bg-slate-50 border-y border-slate-100 relative overflow-hidden'
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className='max-w-4xl mx-auto px-6 lg:px-8 relative z-10'>
          <div className='text-center'>
            <FiShield className='text-3xl text-blue-600/30 mx-auto mb-10' />
            <h2 className='text-[10px] font-black text-blue-600 uppercase tracking-[0.5em] mb-12'>
              Sample Profile Note
            </h2>
            <blockquote className='text-2xl lg:text-3xl font-light text-slate-800 leading-relaxed italic mb-12'>
              &quot;This fictional portfolio is a design sample. Replace all placeholder profile and practice information with verified details before using it for a real provider.&quot;
            </blockquote>
            <div className='flex flex-col items-center justify-center space-y-2'>
              <div className='h-px w-16 bg-slate-300 mb-4' />
              <p className='text-sm font-bold text-slate-900 uppercase tracking-widest'>
                Dr. Jane Doe
              </p>
              <p className='text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em]'>
                Fictional Sample Physician
              </p>
            </div>
          </div>
        </div>
      </motion.section>
    </>
  )
}
