"use client";

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { 
  User, 
  Sparkles, 
  Sword, 
  Shield, 
  Skull, 
  Heart, 
  Brain, 
  Zap,
  Plus,
  Loader2,
  Trash2,
  Image as ImageIcon,
  MessageSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CharacterForgePage() {
  const [characters, setCharacters] = useState([
    { id: 1, name: "Kaelen Voss", role: "Protagonist", alignment: "Chaotic Good", traits: ["Resilient", "Stoic", "Cybernetic"] },
    { id: 2, name: "General Malakor", role: "Antagonist", alignment: "Lawful Evil", traits: ["Tactician", "Brutal", "Ancient"] },
  ]);

  return (
    <main className="flex-1 flex flex-col pt-24 min-h-screen bg-background">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-6 w-full py-12">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-5xl font-black tracking-tight mb-2">Character <span className="text-accent">Forge</span></h1>
            <p className="text-foreground/40 italic">Create legends, monsters, and everything in between.</p>
          </div>
          <button className="bg-accent text-background px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:scale-105 transition-all shadow-[0_0_20px_rgba(0,242,255,0.3)]">
            <Plus className="w-5 h-5" /> New Character
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Character List */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            {characters.map((char) => (
              <motion.div 
                key={char.id}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="group relative glass rounded-[2.5rem] border-white/5 overflow-hidden p-8 hover:border-accent/30 transition-all cursor-pointer"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-accent/20 to-secondary/20 flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform">
                    <User className="w-10 h-10 text-accent" />
                  </div>
                  <div className="flex gap-2">
                    <IconButton icon={MessageSquare} />
                    <IconButton icon={Trash2} color="red-500" />
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-2xl font-black group-hover:text-accent transition-colors">{char.name}</h3>
                    <p className="text-xs text-foreground/40 font-mono uppercase tracking-widest">{char.role} • {char.alignment}</p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {char.traits.map(trait => (
                      <span key={trait} className="px-3 py-1 rounded-full bg-white/5 text-[10px] font-bold text-foreground/60 border border-white/5">
                        {trait}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
                  <div className="flex gap-1">
                    <StatDot icon={Brain} value={8} />
                    <StatDot icon={Sword} value={9} />
                    <StatDot icon={Heart} value={5} />
                  </div>
                  <button className="text-xs font-bold text-accent hover:underline">Forge Details</button>
                </div>
              </motion.div>
            ))}

            <div className="border-2 border-dashed border-white/5 rounded-[2.5rem] flex flex-col items-center justify-center p-12 text-foreground/20 hover:border-accent/20 hover:text-accent/40 transition-all cursor-pointer">
              <Plus className="w-12 h-12 mb-4" />
              <p className="font-bold uppercase tracking-widest">Add Legend</p>
            </div>
          </div>

          {/* AI Generation Panel */}
          <div className="space-y-6">
            <div className="glass rounded-[2rem] p-8 border-accent/20 sticky top-32">
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="text-accent w-6 h-6" />
                <h3 className="text-xl font-bold">AI Personality Forge</h3>
              </div>

              <div className="space-y-6">
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Base Archetype</label>
                  <select className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-accent outline-none appearance-none">
                    <option>The Reluctant Hero</option>
                    <option>The Broken Noble</option>
                    <option>The Silent Assassin</option>
                    <option>The Mad Scientist</option>
                  </select>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Lore Origin</label>
                  <textarea 
                    placeholder="Born in the star-canyons of the Neon Dynasty..."
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm h-32 focus:border-accent outline-none resize-none"
                  />
                </div>

                <button className="w-full bg-accent text-background py-4 rounded-xl font-black text-lg hover:shadow-[0_0_30px_rgba(0,242,255,0.4)] transition-all">
                  Generate Personality
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

const IconButton = ({ icon: Icon, color = "foreground/40" }: any) => (
  <button className={`p-2 hover:bg-white/5 rounded-lg text-${color} transition-colors`}>
    <Icon className="w-4 h-4" />
  </button>
);

const StatDot = ({ icon: Icon, value }: any) => (
  <div className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded-lg border border-white/5">
    <Icon className="w-3 h-3 text-accent/60" />
    <span className="text-[10px] font-mono text-foreground/40">{value}</span>
  </div>
);
