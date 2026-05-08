"use client";

import React from 'react';
import { Navbar } from '@/components/Navbar';
import { 
  Globe, 
  Map, 
  Flag, 
  CloudLightning, 
  Cpu, 
  History,
  Plus,
  Compass,
  Layout,
  Network,
  Sword,
  Search,
  Sparkles
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function WorldBuilderPage() {
  const kingdoms = [
    { name: "Neon District", type: "Cyberpunk Metropolis", status: "Growing" },
    { name: "Aether Heights", type: "Floating Citadel", status: "Contested" },
    { name: "The Void Wastes", type: "Wasteland", status: "Ancient" }
  ];

  return (
    <main className="flex-1 flex flex-col pt-24 min-h-screen bg-[#020205]">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-6 w-full py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-16">
          <div>
            <h1 className="text-5xl font-black tracking-tight mb-2">World <span className="text-accent">Builder</span></h1>
            <p className="text-foreground/40 font-mono text-sm tracking-widest uppercase">The Nexus of Lore and Reality</p>
          </div>
          <div className="flex gap-4">
            <div className="glass px-4 py-2 rounded-xl border-white/5 flex items-center gap-3">
              <Search className="w-4 h-4 text-foreground/40" />
              <input placeholder="Search kingdoms..." className="bg-transparent border-none outline-none text-sm w-40" />
            </div>
            <button className="bg-accent text-background px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:scale-105 transition-all">
              <Plus className="w-5 h-5" /> Initialize Realm
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Quick Stats */}
          <div className="lg:col-span-1 space-y-6">
            <StatCard icon={Globe} label="Realms" value="12" color="accent" />
            <StatCard icon={Flag} label="Factions" value="48" color="secondary" />
            <StatCard icon={CloudLightning} label="Magic Systems" value="3" color="pink-500" />
            
            <div className="glass rounded-3xl p-6 border-white/5 mt-12">
              <div className="flex items-center gap-2 mb-4">
                <Network className="w-4 h-4 text-accent" />
                <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Network Health</span>
              </div>
              <div className="space-y-4">
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: "75%" }} className="h-full bg-accent" />
                </div>
                <p className="text-[10px] text-foreground/20 leading-relaxed italic">
                  Lore continuity is currently at 75%. Consider adding more mythology cards to bridge the timeline gap.
                </p>
              </div>
            </div>
          </div>

          {/* Active Realms */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {kingdoms.map((realm, i) => (
                <motion.div
                  key={realm.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="group relative glass rounded-[3rem] border-white/5 overflow-hidden hover:border-accent/30 transition-all"
                >
                  <div className="aspect-[2/1] bg-gradient-to-br from-accent/5 to-secondary/5 relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center opacity-10 group-hover:scale-125 transition-transform duration-1000">
                      <Globe className="w-40 h-40" />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#020205] to-transparent" />
                    <div className="absolute top-6 right-6">
                      <div className="bg-accent/10 border border-accent/20 px-3 py-1 rounded-full text-[10px] font-bold text-accent uppercase tracking-widest">
                        {realm.status}
                      </div>
                    </div>
                  </div>
                  <div className="p-10 -mt-8 relative">
                    <div className="w-16 h-16 rounded-2xl bg-black border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <Compass className="w-8 h-8 text-accent" />
                    </div>
                    <h3 className="text-3xl font-black mb-2">{realm.name}</h3>
                    <p className="text-sm text-foreground/40 mb-8">{realm.type}</p>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <WorldAction icon={History} label="Lore" />
                      <WorldAction icon={Layout} label="Map" />
                      <WorldAction icon={Sword} label="Conflicts" />
                      <WorldAction icon={Sparkles} label="Mythology" />
                    </div>
                  </div>
                </motion.div>
              ))}
              
              <div className="border-2 border-dashed border-white/5 rounded-[3rem] flex flex-col items-center justify-center p-12 text-foreground/20 hover:border-accent/20 hover:text-accent/40 transition-all cursor-pointer min-h-[400px]">
                <Plus className="w-16 h-16 mb-6" />
                <h3 className="text-xl font-bold uppercase tracking-widest">Construct New Realm</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

const StatCard = ({ icon: Icon, label, value, color }: any) => (
  <div className="glass p-6 rounded-3xl border-white/5 flex items-center justify-between group hover:border-white/10 transition-all">
    <div className="flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl bg-${color}/10 flex items-center justify-center text-${color}`}>
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <p className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest">{label}</p>
        <p className="text-2xl font-black">{value}</p>
      </div>
    </div>
  </div>
);

const WorldAction = ({ icon: Icon, label }: any) => (
  <button className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/5 hover:border-accent/20 hover:bg-accent/10 transition-all text-left group">
    <Icon className="w-4 h-4 text-foreground/20 group-hover:text-accent transition-colors" />
    <span className="text-xs font-bold text-foreground/40 group-hover:text-foreground transition-colors uppercase tracking-tight">{label}</span>
  </button>
);
