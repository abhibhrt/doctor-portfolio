'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { FiInfo, FiMapPin, FiPhoneCall } from 'react-icons/fi'

const fadeIn = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0 },
}

export default function ContactHero() {
  return (
    <section className="relative bg-white pb-16 pt-20 lg:pt-20 lg:pb-24 overflow-hidden border-b border-slate-100">
      <div
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l30 30-30 30L0 30z' fill='%23000' fill-rule='evenodd'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <motion.div
            className="lg:col-span-7 space-y-8"
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center space-x-3">
              <div className="p-2 bg-slate-900 rounded-sm">
                <FiPhoneCall className="text-blue-400 text-xs" />
              </div>
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.3em]">
                Contact Information
              </span>
            </div>

            <div className="space-y-6 max-w-2xl">
              <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 leading-[1.1] tracking-tight">
                Practice details <br />
                <span className="text-blue-600 font-light italic">are not available.</span>
              </h1>
              <p className="text-lg text-slate-500 leading-relaxed">
                Dr. Jane Doe and the practice shown here are fictional placeholders. No real address, phone number, email, clinic, or appointment service is associated with this demo.
              </p>
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-5 space-y-8"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="border border-slate-200 p-8 rounded-sm shadow-sm bg-white">
              <div className="flex items-center gap-3 mb-6">
                <FiInfo className="text-blue-600" />
                <h2 className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                  Fictional Sample Profile
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Replace this section with verified practice contact details only when you are ready to publish a real provider profile.
              </p>
              <div className="flex items-center gap-3 mt-8 pt-6 border-t border-slate-100 text-slate-400">
                <FiMapPin />
                <span className="text-xs font-bold uppercase tracking-widest">No location provided</span>
              </div>
            </div>

            <Link
              href="/appointment"
              className="block border border-slate-200 p-6 text-sm font-bold text-slate-700 hover:border-blue-300 hover:text-blue-600 transition-colors"
            >
              Appointment demo information
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
