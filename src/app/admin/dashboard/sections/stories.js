'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiCamera, FiX, FiTrash2, FiSend,
  FiPlay, FiPlus, FiFilm, FiImage, FiClock
} from 'react-icons/fi';
import { useAlert } from '@/app/hooks/useAlert';
import { formatDateTimeSafe } from '@/app/utils/dateFormat';

export default function Story() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [caption, setCaption] = useState('');
  const [uploading, setUploading] = useState(false);
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [selectedStory, setSelectedStory] = useState(null);
  const { showAlert } = useAlert();

  const fetchStories = async () => {
    setLoading(true);
    try {
      const res = await axios.get('/api/routes/story');
      setStories(res.data || []);
    } catch (err) {
      showAlert('Failed to retrieve clinical updates', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setMounted(true);
    fetchStories();
  }, []);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  const getToken = () => {
    const stored = localStorage.getItem('admin');
    if (!stored) return null;
    try {
      const admin = JSON.parse(stored);
      return admin?.token || null;
    } catch { return null; }
  };

  const handleUpload = async () => {
    if (!file) return showAlert('No media asset selected', 'warning');
    const token = getToken();
    try {
      setUploading(true);
      const formData = new FormData();
      formData.append('file', file);
      formData.append('caption', caption);

      const res = await axios.post('/api/routes/story', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`,
        },
      });

      showAlert('Asset dispatched successfully', 'success');
      resetSelection();
      setStories((prev) => [res.data, ...prev]);
    } catch (err) {
      showAlert('Dispatch failed', 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    const token = getToken();
    if (!window.confirm('Permanently delete this clinical record?')) return;
    try {
      await axios.delete(`/api/routes/story/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      showAlert('Record purged', 'success');
      setStories((prev) => prev.filter((s) => s._id !== id));
      setSelectedStory(null);
    } catch (err) {
      showAlert('Purge failed', 'error');
    }
  };

  const resetSelection = () => {
    setFile(null);
    setPreview(null);
    setCaption('');
  };

  return (
    <div className="space-y-12">
      {/* Institutional Asset Ingestion */}
      <section className="bg-white border border-slate-200 rounded-sm overflow-hidden">
        <div className="bg-slate-50 border-b border-slate-200 px-6 py-3 flex justify-between items-center">
          <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-900">Media Dispatch Terminal</h3>
          <span className="text-[9px] font-bold text-slate-400 uppercase">Input: Photo/Video</span>
        </div>

        <div className="p-8">
          {!preview ? (
            <div className="group relative border-2 border-dashed border-slate-200 hover:border-blue-500 transition-colors duration-500 h-80 flex flex-col items-center justify-center bg-slate-50/50">
              <input
                type="file"
                accept="image/*,video/*"
                onChange={handleFileChange}
                className="absolute inset-0 opacity-0 cursor-pointer z-10"
              />
              <div className="p-6 bg-white border border-slate-200 shadow-sm group-hover:scale-110 transition-transform duration-500">
                <FiCamera className="text-3xl text-slate-900" />
              </div>
              <p className="mt-6 text-[11px] font-black uppercase tracking-widest text-slate-900">Upload Clinical Update</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase mt-2 tracking-widest">Max File Size: 50MB</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="relative aspect-video bg-black rounded-sm overflow-hidden border border-slate-900 shadow-2xl">
                {file.type.startsWith('video/') ? (
                  <video src={preview} controls className="w-full h-full object-contain" />
                ) : (
                  <img src={preview} alt="preview" className="w-full h-full object-contain" />
                )}
                <button onClick={resetSelection} className="absolute top-4 right-4 bg-slate-900/80 text-white p-2 hover:bg-red-600 transition-colors">
                  <FiX />
                </button>
              </div>

              <div className="flex flex-col justify-between">
                <div>
                  <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 block mb-2">Narrative Annotation</label>
                  <textarea
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    placeholder="Enter clinical description..."
                    className="w-full p-4 text-sm bg-slate-50 border border-slate-200 focus:ring-1 focus:ring-blue-500 focus:outline-none rounded-sm h-40 font-medium leading-relaxed"
                  />
                </div>
                <button
                  onClick={handleUpload}
                  disabled={uploading}
                  className="mt-4 flex items-center justify-center space-x-3 bg-slate-900 text-white py-4 font-black text-[10px] uppercase tracking-[0.2em] hover:bg-blue-600 disabled:bg-slate-300 transition-all duration-500"
                >
                  <FiSend />
                  <span>{uploading ? 'Processing Dispatch...' : 'Execute Dispatch'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Active Registry Grid */}
      <section>
        <div className="flex items-center space-x-4 mb-8">
          <h2 className="text-[10px] font-black text-slate-900 uppercase tracking-[0.3em] whitespace-nowrap">Active Dispatch Registry</h2>
          <div className="h-px w-full bg-slate-100" />
        </div>

        {loading ? (
          <div className="h-40 flex items-center justify-center text-slate-400 text-[10px] font-black uppercase tracking-widest">Syncing Records...</div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-6">
            {stories.map((story) => (
              <motion.div key={story._id} whileHover={{ y: -5 }} className="group">
                <button
                  onClick={() => setSelectedStory(story)}
                  className="relative w-full aspect-[3/4] bg-slate-100 border border-slate-200 overflow-hidden rounded-sm shadow-sm transition-all group-hover:shadow-xl group-hover:border-blue-500"
                >
                  {story.resource_type === 'video' ? (
                    <video src={story.url} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" muted />
                  ) : (
                    <img src={story.url} alt="" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                    {story.resource_type === 'video' ? <FiFilm className="text-white" /> : <FiImage className="text-white" />}
                  </div>
                </button>
                <div className="mt-3 flex items-center justify-between px-1">
                  <div className="flex items-center space-x-2 text-slate-400">
                    <FiClock size={10} />
                    <span className="text-[8px] font-black uppercase tracking-widest">
                      {mounted ? formatDateTimeSafe(story.createdAt, { timeStyle: 'short' }).replace(',', '') : ''}
                    </span>
                  </div>
                  <button onClick={() => handleDelete(story._id)} className="text-slate-300 hover:text-red-600 transition-colors">
                    <FiTrash2 size={12} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* Full-Screen Clinical Viewer */}
      <AnimatePresence>
        {selectedStory && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/98 z-[100] flex items-center justify-center p-8"
          >
            <div className="max-w-4xl w-full h-full flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center space-x-4">
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-500">Clinical Asset View</span>
                  <div className="h-px w-12 bg-slate-800" />
                  <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">
                    Uploaded: {new Date(selectedStory.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <button onClick={() => setSelectedStory(null)} className="text-white p-3 border border-slate-800 hover:bg-white hover:text-black transition-all">
                  <FiX size={20} />
                </button>
              </div>

              <div className="flex-1 bg-black border border-slate-800 relative group overflow-hidden">
                {selectedStory.resource_type === 'video' ? (
                  <video src={selectedStory.url} autoPlay controls className="w-full h-full object-contain" />
                ) : (
                  <img src={selectedStory.url} alt="" className="w-full h-full object-contain" />
                )}
              </div>

              <div className="mt-8 bg-slate-900 border border-slate-800 p-8">
                <h4 className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-500 mb-3">Annotation</h4>
                <p className="text-white text-lg font-medium leading-relaxed italic">
                  {selectedStory.caption || "No annotation provided for this record."}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}