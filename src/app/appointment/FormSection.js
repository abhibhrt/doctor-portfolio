'use client'

import { useState } from 'react'
import axios from 'axios'
import { motion } from 'framer-motion'
import { FiCheckCircle, FiInfo, FiShield } from 'react-icons/fi'

function getTodayDate() {
    return new Date().toISOString().slice(0, 10)
}

export default function FormSection() {
    const [form, setForm] = useState({
        name: '',
        phone: '',
        email: '',
        date: getTodayDate(),
        type: 'consultation'
    })
    const [submitting, setSubmitting] = useState(false)
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')

    function handleChange(event) {
        setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
    }

    async function handleSubmit(event) {
        event.preventDefault()
        setSubmitting(true)
        setMessage('')
        setError('')

        try {
            const response = await axios.post('/api/routes/appointment', form)
            setMessage(response.data.message)
            setForm({
                name: '',
                phone: '',
                email: '',
                date: getTodayDate(),
                type: 'consultation'
            })
        } catch (requestError) {
            setError(
                requestError.response?.data?.message ||
                'The demo API could not process the request. Check the backend configuration and try again.'
            )
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <section className='py-24 bg-white border-t border-slate-100'>
            <div className='max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-16'>
                <motion.div
                    className='lg:col-span-7 border border-slate-200 shadow-sm overflow-hidden'
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className='bg-slate-900 p-8 text-center'>
                        <FiInfo className='text-blue-400 text-xl mx-auto mb-4' />
                        <p className='text-[10px] font-bold text-blue-400 uppercase tracking-[0.3em] mb-3'>
                            Test Data Only
                        </p>
                        <h2 className='text-2xl font-bold text-white tracking-tight'>
                            Demo Appointment Form
                        </h2>
                    </div>
                    <form onSubmit={handleSubmit} className='p-8 md:p-10 space-y-5'>
                        <p className='text-sm text-slate-600 leading-relaxed'>
                            This form sends a test booking to this project&apos;s Next.js API and stores it in the configured database. It is not a real clinic.
                        </p>
                        <p className='text-sm font-bold text-slate-800 leading-relaxed'>
                            Use fictional test details only. Do not enter real names, contact details, or health information.
                        </p>

                        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                            <label className='text-xs font-semibold text-slate-700'>
                                Test name
                                <input
                                    name='name'
                                    value={form.name}
                                    onChange={handleChange}
                                    required
                                    minLength={2}
                                    maxLength={100}
                                    autoComplete='off'
                                    className='mt-2 w-full border border-slate-200 px-3 py-2 text-sm'
                                />
                            </label>
                            <label className='text-xs font-semibold text-slate-700'>
                                Test phone
                                <input
                                    name='phone'
                                    type='tel'
                                    value={form.phone}
                                    onChange={handleChange}
                                    required
                                    autoComplete='off'
                                    className='mt-2 w-full border border-slate-200 px-3 py-2 text-sm'
                                />
                            </label>
                            <label className='text-xs font-semibold text-slate-700'>
                                Test email
                                <input
                                    name='email'
                                    type='email'
                                    value={form.email}
                                    onChange={handleChange}
                                    required
                                    autoComplete='off'
                                    className='mt-2 w-full border border-slate-200 px-3 py-2 text-sm'
                                />
                            </label>
                            <label className='text-xs font-semibold text-slate-700'>
                                Demo date
                                <input
                                    name='date'
                                    type='date'
                                    value={form.date}
                                    onChange={handleChange}
                                    min={getTodayDate()}
                                    required
                                    className='mt-2 w-full border border-slate-200 px-3 py-2 text-sm'
                                />
                            </label>
                            <label className='text-xs font-semibold text-slate-700 md:col-span-2'>
                                Demo appointment type
                                <select
                                    name='type'
                                    value={form.type}
                                    onChange={handleChange}
                                    className='mt-2 w-full border border-slate-200 px-3 py-2 text-sm'
                                >
                                    <option value='consultation'>Consultation</option>
                                    <option value='preventive-health'>Preventive health</option>
                                    <option value='routine-checkup'>Routine checkup</option>
                                    <option value='follow-up'>Follow-up</option>
                                </select>
                            </label>
                        </div>

                        {message && (
                            <p role='status' className='flex items-center gap-2 text-sm text-emerald-700'>
                                <FiCheckCircle /> {message}
                            </p>
                        )}
                        {error && <p role='alert' className='text-sm text-red-700'>{error}</p>}

                        <button
                            type='submit'
                            disabled={submitting}
                            className='w-full bg-slate-900 text-white px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-blue-600 disabled:opacity-60'
                        >
                            {submitting ? 'Submitting test booking...' : 'Submit test booking'}
                        </button>
                    </form>
                </motion.div>

                <motion.div
                    className='lg:col-span-5 space-y-8'
                    initial={{ opacity: 0, x: 15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                >
                    <div className='border border-slate-200 p-8 bg-white'>
                        <div className='flex items-center space-x-3 mb-6'>
                            <FiShield className='text-blue-600 text-lg' />
                            <h3 className='text-[11px] font-bold text-slate-500 uppercase tracking-[0.2em]'>
                                Profile Information
                            </h3>
                        </div>
                        <p className='text-sm font-bold text-slate-900 uppercase tracking-tight'>Dr. Jane Doe</p>
                        <p className='text-xs text-slate-500 font-medium leading-relaxed mt-2'>
                            Fictional sample physician<br />
                            Credentials and practice details not provided
                        </p>
                    </div>

                    <div className='p-8 bg-slate-900 text-white'>
                        <h3 className='text-[10px] font-bold uppercase tracking-[0.3em] text-blue-400 mb-5'>
                            Demo Storage
                        </h3>
                        <p className='text-xs font-medium text-slate-300 leading-relaxed'>
                            Test booking fields are saved in MongoDB for the admin dashboard. Use fictional data only; the form does not ask for health history or medical details.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
