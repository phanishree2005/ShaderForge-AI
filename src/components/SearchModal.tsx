"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Command, Loader2, Play, Compass } from 'lucide-react';
import { useRouter } from 'next/navigation';

export const SearchModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        isOpen ? onClose() : null; // This is handled by the parent mostly, but good to have
      }
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const searchShaders = async () => {
      setIsSearching(true);
      try {
        const res = await fetch('/api/shaders');
        const data = await res.json();
        if (data.success) {
          const filtered = data.data.filter((s: any) => 
            s.name.toLowerCase().includes(query.toLowerCase())
          );
          setResults(filtered);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setIsSearching(false);
      }
    };

    const timeout = setTimeout(searchShaders, 300);
    return () => clearTimeout(timeout);
  }, [query]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
          />
          
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: -20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: -20 }}
            className="relative w-full max-w-2xl bg-[#0a0a0c] border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="p-4 border-b border-white/5 flex items-center gap-3">
              <Search className="w-5 h-5 text-foreground/40" />
              <input 
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search shaders, creators, or effects..."
                className="flex-1 bg-transparent border-none outline-none text-lg text-foreground placeholder:text-foreground/20"
              />
              <div className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded border border-white/10">
                <span className="text-[10px] text-foreground/40 font-mono">ESC</span>
              </div>
              <button onClick={onClose} className="p-1 hover:bg-white/5 rounded-lg transition-colors">
                <X className="w-5 h-5 text-foreground/40" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-2">
              {isSearching ? (
                <div className="flex items-center justify-center py-12 gap-3 text-foreground/40">
                  <Loader2 className="w-5 h-5 animate-spin text-accent" />
                  <span className="text-sm font-mono">Searching the forge...</span>
                </div>
              ) : results.length > 0 ? (
                <div className="space-y-1">
                  {results.map((shader: any) => (
                    <button
                      key={shader._id}
                      onClick={() => {
                        router.push(`/forge?id=${shader._id}`);
                        onClose();
                      }}
                      className="w-full flex items-center gap-4 p-3 rounded-xl hover:bg-accent/10 group transition-all text-left"
                    >
                      <div className="w-12 h-12 rounded-lg bg-black border border-white/5 flex items-center justify-center group-hover:border-accent/30 overflow-hidden">
                        <Play className="w-5 h-5 text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-sm truncate group-hover:text-accent transition-colors">{shader.name}</h4>
                        <p className="text-xs text-foreground/40 truncate">Modified {new Date(shader.updatedAt).toLocaleDateString()}</p>
                      </div>
                    </button>
                  ))}
                </div>
              ) : query ? (
                <div className="py-12 text-center text-foreground/40">
                  <p className="text-sm">No shaders found matching "{query}"</p>
                </div>
              ) : (
                <div className="py-8 px-4">
                  <p className="text-[10px] font-bold text-foreground/20 uppercase tracking-widest mb-4">Quick Links</p>
                  <div className="grid grid-cols-2 gap-2">
                    <QuickLink icon={Play} label="New Shader" href="/forge" onClick={onClose} />
                    <QuickLink icon={Compass} label="Browse Gallery" href="/explore" onClick={onClose} />
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const QuickLink = ({ icon: Icon, label, href, onClick }: any) => (
  <button 
    onClick={() => { onClick(); window.location.href = href; }}
    className="flex items-center gap-3 p-3 rounded-xl border border-white/5 hover:border-accent/20 hover:bg-white/5 transition-all text-left"
  >
    <Icon className="w-4 h-4 text-accent" />
    <span className="text-sm font-medium">{label}</span>
  </button>
);

