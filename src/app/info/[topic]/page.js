'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import WikiHeader from '../wiki-header';
import WikiContent from '../wiki-content';
import WikiSidebar from '../wiki-sidebar';
import WikiLoader from '../wiki-loader';
import WikiError from '../wiki-error';
import { FiBookOpen, FiSearch } from 'react-icons/fi';

/**
 * Institutional Motion System
 * Focused on a clinical, vertical expansion effect.
 */
const libraryEntrance = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.21, 0.6, 0.35, 1] }
  }
};

export default function WikiPage() {
  const { topic } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [imageLoaded, setImageLoaded] = useState(false);

  const cleanTopic = str => (!str ? '' : decodeURIComponent(str).replace(/-/g, ' ').trim());

  useEffect(() => {
    if (!topic) return;
    const fetchWikiData = async () => {
      setLoading(true);
      setError(null);
      setImageLoaded(false);
      const query = cleanTopic(topic);

      try {
        let res = await fetch(
          `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(query)}`
        );

        // Fallback logic for multi-word clinical terms
        if (!res.ok) {
          const words = query.split(' ').filter(Boolean);
          if (words.length > 1) {
            res = await fetch(
              `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(words[0])}`
            );
          }
        }

        if (!res.ok) throw new Error('Clinical data record not found');
        const json = await res.json();
        setData(json);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchWikiData();
  }, [topic]);

  // SEO & Technical Schema (Unchanged logic, refined naming)
  const structuredData = data ? {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    'headline': data.title,
    'description': data.extract,
    'image': data.thumbnail?.source || data.originalimage?.source,
    'datePublished': data.timestamp,
    'author': { '@type': 'Organization', name: 'Wikipedia Clinical API' }
  } : null;

  if (loading) return <WikiLoader topic={cleanTopic(topic)} />;
  if (error) return <WikiError topic={cleanTopic(topic)} />;

  if (!data) return (
    <div className='min-h-screen bg-white flex flex-col items-center justify-center p-6'>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className='text-center max-w-sm'>
        <FiSearch className='text-4xl text-slate-200 mb-6 mx-auto' />
        <h2 className='text-xs font-black uppercase tracking-[0.3em] text-slate-900 mb-4'>Entry Not Found</h2>
        <p className='text-sm text-slate-400 leading-relaxed font-medium'>
          The specific clinical term could not be retrieved from the central repository.
          Please verify the medical nomenclature.
        </p>
      </motion.div>
    </div>
  );

  return (
    <>
      {structuredData && (
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      )}

      {/* Knowledge Base Container */}
      <div className='min-h-screen bg-slate-50 relative py-12 md:py-24 px-0 sm:px-8'>
        {/* Technical Background Architecture */}
        <div className='absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]' />

        <div className='relative z-10 max-w-6xl mx-auto'>
          {/* Breadcrumb / Status */}
          <div className='flex items-center space-x-3 mb-8 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 px-4 md:px-0'>
            <FiBookOpen className='text-blue-600' />
            <span>Medical Knowledge Base</span>
            <span className='text-slate-200'>/</span>
            <span className='text-slate-900'>{data.title}</span>
          </div>

          <motion.div
            variants={libraryEntrance}
            initial='hidden'
            animate='visible'
            className='bg-white border border-slate-200 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.05)] rounded-sm overflow-hidden'
          >
            {/* Wiki Header Component */}
            <WikiHeader data={data} />

            {/* Encyclopedia Layout: 2/3 Content, 1/3 Meta */}
            <div className='grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-slate-100'>
              <div className='lg:col-span-2 p-8 md:p-12'>
                <WikiContent data={data} />
              </div>

              <aside className='bg-slate-50/50 p-8'>
                <WikiSidebar
                  data={data}
                  imageLoaded={imageLoaded}
                  setImageLoaded={setImageLoaded}
                />
              </aside>
            </div>
          </motion.div>

          {/* Footer Cite */}
          <p className='mt-8 text-center text-[9px] font-bold text-slate-400 uppercase tracking-widest'>
            Data Synchronized via Wikipedia Open API Standards
          </p>
        </div>
      </div>
    </>
  );
}