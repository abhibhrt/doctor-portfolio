'use client';
import { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { FiTrash2, FiEdit3, FiUploadCloud, FiX, FiDatabase, FiTag, FiFileText } from 'react-icons/fi';
import { useAlert } from '@/app/hooks/useAlert';
import { formatDateSafe } from '@/app/utils/dateFormat';
import { motion, AnimatePresence } from 'framer-motion';

export default function Gallery() { 
    const [photos, setPhotos] = useState([]);
    const [loading, setLoading] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);
    const [mounted, setMounted] = useState(false);
    const { showAlert } = useAlert();

    const fileRef = useRef(null);
    const [category, setCategory] = useState('');
    const [caption, setCaption] = useState('');
    const [description, setDescription] = useState('');

    const [editingId, setEditingId] = useState(null);
    const [editCategory, setEditCategory] = useState('');
    const [editCaption, setEditCaption] = useState('');
    const [editDescription, setEditDescription] = useState('');
    const [savingEditId, setSavingEditId] = useState(null);

    useEffect(() => {
        setMounted(true);
        const stored = localStorage.getItem('admin');
        if (stored) {
            try {
                const parsed = JSON.parse(stored);
                if (parsed?.token) setIsAdmin(true);
            } catch { console.warn('Security context invalid'); }
        }
        fetchPhotos();
    }, []);

    const getAuthHeaders = () => {
        const stored = localStorage.getItem('admin');
        if (!stored) return {};
        const admin = JSON.parse(stored);
        return { Authorization: `Bearer ${admin.token}` };
    };

    const fetchPhotos = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`/api/routes/gallery`);
            setPhotos(res.data || []);
        } catch (err) {
            showAlert('Registry sync failed', 'error');
        } finally { setLoading(false); }
    };

    const handleUpload = async (e) => {
        e.preventDefault();
        if (!fileRef.current?.files?.[0]) return showAlert('No asset selected', 'error');

        const form = new FormData();
        form.append('file', fileRef.current.files[0]);
        form.append('category', category);
        form.append('caption', caption);
        form.append('description', description);

        setUploading(true);
        try {
            const res = await axios.post('/api/routes/gallery', form, {
                headers: { ...getAuthHeaders(), 'Content-Type': 'multipart/form-data' },
            });
            setPhotos((prev) => [res.data, ...prev]);
            resetForm();
            showAlert('Asset indexed successfully', 'success');
        } catch (err) {
            showAlert('Indexing failed', 'error');
        } finally { setUploading(false); }
    };

    const resetForm = () => {
        if (fileRef.current) fileRef.current.value = '';
        setCategory(''); setCaption(''); setDescription('');
    };

    const saveEdit = async (id) => {
        setSavingEditId(id);
        try {
            const res = await axios.put(`/api/routes/gallery/${id}`,
                { category: editCategory, caption: editCaption, description: editDescription },
                { headers: { ...getAuthHeaders() } }
            );
            setPhotos((prev) => prev.map((p) => (p._id === id ? res.data : p)));
            setEditingId(null);
            showAlert('Record updated', 'success');
        } catch (err) {
            showAlert('Update failed', 'error');
        } finally { setSavingEditId(null); }
    };

    const handleDelete = async (id) => {
        if (!confirm('Permanent deletion of this clinical asset?')) return;
        try {
            await axios.delete(`/api/routes/gallery/${id}`, { headers: { ...getAuthHeaders() } });
            setPhotos((prev) => prev.filter((p) => p._id !== id));
            showAlert('Asset purged', 'success');
        } catch (err) { showAlert('Purge failed', 'error'); }
    };

    if (!mounted) return null;

    return (
        <div className="space-y-12">
            {/* Asset Intake Terminal */}
            {isAdmin && (
                <section className="bg-white border border-slate-200 rounded-sm overflow-hidden shadow-sm">
                    <div className="bg-slate-50 border-b border-slate-200 px-6 py-3 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <FiDatabase className="text-blue-600" size={14} />
                            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-900">Asset Indexing Terminal</h3>
                        </div>
                    </div>
                    
                    <form onSubmit={handleUpload} className="p-8 grid grid-cols-1 lg:grid-cols-4 gap-6">
                        <div className="lg:col-span-1">
                            <label className="group relative h-full min-h-[160px] border-2 border-dashed border-slate-200 hover:border-blue-500 transition-all flex flex-col items-center justify-center bg-slate-50/50 cursor-pointer rounded-sm">
                                <input ref={fileRef} type="file" accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" />
                                <FiUploadCloud className="text-2xl text-slate-300 group-hover:text-blue-500 transition-colors" />
                                <span className="mt-2 text-[9px] font-black uppercase tracking-widest text-slate-400 group-hover:text-slate-900">Select File</span>
                            </label>
                        </div>

                        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-4">
                                <div>
                                    <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1.5 block">Classification</label>
                                    <div className="relative">
                                        <FiTag className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" />
                                        <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="e.g. LAB_RESULTS" className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-sm text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" />
                                    </div>
                                </div>
                                <div>
                                    <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1.5 block">Asset Nomenclature</label>
                                    <div className="relative">
                                        <FiFileText className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" />
                                        <input value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="Record Title" className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-sm text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" />
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-col h-full">
                                <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1.5 block">Clinical Description</label>
                                <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Technical details..." className="flex-1 w-full p-3 bg-slate-50 border border-slate-200 rounded-sm text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none" />
                            </div>
                        </div>
                        
                        <div className="lg:col-span-4 flex justify-end gap-3 pt-4 border-t border-slate-100">
                            <button type="button" onClick={resetForm} className="px-6 py-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors cursor-pointer">Clear Input</button>
                            <button type="submit" disabled={uploading} className="bg-slate-900 text-white px-8 py-2 text-[10px] font-black uppercase tracking-[0.2em] hover:bg-blue-600 transition-all disabled:bg-slate-200 cursor-pointer">
                                {uploading ? 'Processing...' : 'Execute Indexing'}
                            </button>
                        </div>
                    </form>
                </section>
            )}

            {/* Archives Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {photos.map((photo) => (
                    <motion.div key={photo._id} layout className="bg-white border border-slate-200 rounded-sm overflow-hidden group hover:shadow-xl transition-all duration-500">
                        <div className="relative aspect-square bg-slate-900 overflow-hidden">
                            <img src={photo.url} alt="" className="w-full h-full object-cover opacity-90 group-hover:scale-110 group-hover:opacity-100 transition-all duration-700 grayscale group-hover:grayscale-0" />
                            
                            <div className="absolute top-0 inset-x-0 p-3 flex justify-between items-start translate-y-[-10px] group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                                <span className="bg-slate-900/90 text-[8px] font-black uppercase tracking-[0.2em] text-blue-400 px-2 py-1 border border-blue-900/50">
                                    {photo.category || 'NO_CAT'}
                                </span>
                                {isAdmin && (
                                    <div className="flex gap-1">
                                        <button onClick={() => { setEditingId(photo._id); setEditCategory(photo.category); setEditCaption(photo.caption); setEditDescription(photo.description); }} className="bg-white p-2 text-slate-900 hover:bg-blue-500 hover:text-white transition-colors shadow-xl cursor-pointer">
                                            <FiEdit3 size={12} />
                                        </button>
                                        <button onClick={() => handleDelete(photo._id)} className="bg-white p-2 text-slate-900 hover:bg-red-600 hover:text-white transition-colors shadow-xl cursor-pointer">
                                            <FiTrash2 size={12} />
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="p-4 space-y-3">
                            {editingId === photo._id ? (
                                <div className="space-y-2">
                                    <input value={editCategory} onChange={(e) => setEditCategory(e.target.value)} className="w-full text-[10px] p-1 border" />
                                    <input value={editCaption} onChange={(e) => setEditCaption(e.target.value)} className="w-full text-[10px] p-1 border" />
                                    <div className="flex gap-2">
                                        <button onClick={() => saveEdit(photo._id)} className="flex-1 bg-slate-900 text-white text-[8px] font-bold py-1 uppercase cursor-pointer">Save</button>
                                        <button onClick={() => setEditingId(null)} className="flex-1 bg-slate-100 text-[8px] font-bold py-1 uppercase cursor-pointer">X</button>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <h4 className="text-[11px] font-black uppercase tracking-wider text-slate-900 truncate">{photo.caption || 'Untitled Asset'}</h4>
                                    <p className="text-[10px] text-slate-500 leading-relaxed line-clamp-2 h-8 italic">"{photo.description || 'No descriptive data.'}"</p>
                                    <div className="pt-3 border-t border-slate-50 flex items-center justify-between">
                                        <span className="text-[8px] font-black text-slate-300 tracking-[0.2em] uppercase">
                                            {formatDateSafe(photo.createdAt)}
                                        </span>
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500/20 animate-pulse" />
                                    </div>
                                </>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}