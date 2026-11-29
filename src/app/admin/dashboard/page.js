'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiMenu, FiX, FiCalendar, FiImage, FiBookOpen, FiLogOut
} from 'react-icons/fi';
import Appointments from './sections/appointments';
import Gallery from './sections/gallery';
import Story from './sections/stories';

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeSection, setActiveSection] = useState('appointments');
  const router = useRouter();

  const sections = {
    appointments: { icon: FiCalendar, title: 'Clinical Appointments', code: 'REG-01' },
    gallery: { icon: FiImage, title: 'Asset Management', code: 'IMG-02' },
    story: { icon: FiBookOpen, title: 'Clinical Narrative', code: 'LIT-03' }
  };

  function handleLogout() {
    if (!window.confirm('Terminate administrative session?')) return;
    if (typeof window !== 'undefined') {
      localStorage.removeItem("admin");
      window.dispatchEvent(new Event('admin-logout'));
      router.push('/admin');
    }
  }

  const renderContent = () => {
    switch (activeSection) {
      case 'appointments': return <Appointments />
      case 'gallery': return <Gallery />
      case 'story': return <Story />
      default: return null;
    }
  };

  return (
    <div className="flex h-screen bg-white text-slate-900 overflow-hidden selection:bg-blue-100">
      
      {/* Institutional Sidebar */}
      <motion.aside 
        animate={{ width: sidebarOpen ? 280 : 0 }}
        className="bg-slate-950 text-white flex flex-col border-r border-slate-800 z-50 shadow-2xl"
      >
        {/* Branding Header */}
        <div className="h-20 flex items-center px-6">
          <AnimatePresence>
            {sidebarOpen && (
              <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className="ml-4 overflow-hidden whitespace-nowrap"
              >
                <h1 className="text-[10px] font-black uppercase tracking-[0.4em] text-white">
                  Registry <span className="text-blue-500">Admin</span>
                </h1>
                <p className="text-[8px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">Sample Practice v1.0</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Navigation Registry */}
        <nav className="flex-1 mt-8 space-y-2 px-3">
          {Object.entries(sections).map(([key, { icon: Icon, title, code }]) => (
            <button
              key={key}
              onClick={() => setActiveSection(key)}
              className={`w-full flex items-center h-12 transition-all duration-300 relative group overflow-hidden cursor-pointer ${
                activeSection === key ? 'text-white' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {activeSection === key && (
                <motion.div layoutId="activeNav" className="absolute inset-0 bg-blue-600/10 border-r-2 border-blue-500" />
              )}
              <div className="flex items-center px-4 z-10">
                <Icon className={`text-lg flex-shrink-0 ${activeSection === key ? 'text-blue-500' : ''}`} />
                <AnimatePresence>
                  {sidebarOpen && (
                    <motion.div 
                      initial={{ opacity: 0 }} 
                      animate={{ opacity: 1 }} 
                      className="ml-4 flex flex-col items-start"
                    >
                      <span className="text-[10px] font-black uppercase tracking-widest">{title}</span>
                      <span className="text-[7px] font-mono text-slate-600 tracking-tighter">{code}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </button>
          ))}
        </nav>

        {/* System Termination */}
        <div className="p-3 border-t border-slate-800">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center h-12 px-4 text-slate-500 hover:text-red-400 hover:bg-red-400/5 transition-all duration-300 cursor-pointer"
          >
            <FiLogOut className="text-lg flex-shrink-0" />
            {sidebarOpen && <span className="ml-4 text-[10px] font-black uppercase tracking-widest">Logout Session</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Command Workspace */}
      <div className="flex-1 flex flex-col min-w-0 bg-slate-50/50">
        
        {/* Workspace Header */}
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 relative z-40">
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-slate-100 transition-colors text-slate-900 border border-slate-200 rounded-sm cursor-pointer"
            >
              {sidebarOpen ? <FiX size={16} /> : <FiMenu size={16} />}
            </button>
            <div className="h-6 w-px bg-slate-200" />
            <div>
              <h2 className="text-sm font-black uppercase tracking-[0.3em] text-slate-900">
                {sections[activeSection].title}
              </h2>
              <div className="flex items-center space-x-2">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Real-time Terminal Data</span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-right hidden sm:block">
              <p className="text-[10px] font-black text-slate-900 uppercase tracking-widest leading-none">Dr. Jane Doe</p>
              <p className="text-[8px] font-bold text-blue-600 uppercase tracking-widest mt-1">Demo Administrator</p>
            </div>
            <div className="w-10 h-10 border border-slate-200 rounded-sm bg-slate-900 text-white shadow-sm flex items-center justify-center text-xs font-bold tracking-widest">
              JD
            </div>
          </div>
        </header>

        {/* Diagnostic Scroll Area */}
        <main className="flex-1 overflow-auto p-8 relative">
          <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-40" />
          <div className="relative z-10 max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}