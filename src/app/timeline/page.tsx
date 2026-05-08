"use client";

import React from 'react';
import { Navbar } from '@/components/Navbar';
import { 
  Clock, 
  History, 
  Zap, 
  Skull, 
  Sword, 
  Crown, 
  Plus, 
  ChevronRight,
  Sparkles,
  Search,
  Filter
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function TimelinePage() {
  const events = [
    { year: "2042", title: "The Great Fracture", icon: Zap, type: "Cataclysm", desc: "The first tears in reality appeared over the Tokyo ruins." },
    { year: "2055", title: "Rise of the Neon Empress", icon: Crown, type: "Political", desc: "Aiko Sato unites the splintered districts under one banner." },
    { year: "2068", title: "The Siege of Aether", icon: Sword, type: "War", desc: "Floating citadels were brought down by the terrestrial rebels." },
    { year: "2089", title: "The Last Muse", icon: Skull, type: "Character", desc: "The death of the oldest sentient AI sparks a cultural revolution." }
  ];

  return (
    <main className="flex-1 flex flex-col pt-24 min-h-screen bg-background">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-6 w-full py-12">
        <div className="flex items-center justify-between mb-16">
          <div>
            <h1 className="text-5xl font-black tracking-tight mb-2">Chronos <span className="text-accent">Timeline</span></h1>
            <p className="text-foreground/40 italic">Visualize the threads of fate across eternity.</p>
          </div>
          <div className="flex gap-4">
             <button className="bg-white/5 border border-white/5 p-3 rounded-xl hover:bg-white/10 transition-all text-foreground/40">
              <Filter className="w-5 h-5" />
            </button>
            <button className="bg-accent text-background px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:scale-105 transition-all">
              <Plus className="w-5 h-5" /> Add Historical Event
            </button>
          </div>
        </div>

        <div className="relative">
          {/* Timeline Vertical Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-accent/50 via-secondary/50 to-transparent transform -translate-x-1/2 hidden lg:block" />

          <div className="space-y-24">
            {events.map((event, i) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                className={`relative flex items-center justify-between w-full lg:flex-row ${i % 2 === 0 ? "lg:flex-row-reverse" : ""}`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-1/2 top-1/2 w-12 h-12 rounded-full bg-[#020205] border border-accent flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2 z-10 hidden lg:flex shadow-[0_0_20px_rgba(0,242,255,0.4)]">
                  <event.icon className="w-5 h-5 text-accent" />
                </div>

                {/* Content Card */}
                <div className="w-full lg:w-[45%]">
                  <div className="group glass rounded-[2.5rem] border-white/5 p-10 hover:border-accent/30 transition-all relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                      <event.icon className="w-24 h-24" />
                    </div>
                    
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-accent font-mono text-2xl font-black">{event.year}</span>
                      <div className="w-1.5 h-1.5 rounded-full bg-accent/30" />
                      <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest">{event.type}</span>
                    </div>

                    <h3 className="text-3xl font-black mb-4 group-hover:text-accent transition-colors">{event.title}</h3>
                    <p className="text-foreground/40 leading-relaxed mb-6">
                      {event.desc}
                    </p>

                    <div className="flex gap-4">
                      <button className="text-[10px] font-bold text-accent uppercase tracking-widest hover:underline flex items-center gap-1">
                        Linked Characters <ChevronRight className="w-3 h-3" />
                      </button>
                      <button className="text-[10px] font-bold text-foreground/20 uppercase tracking-widest hover:text-foreground/40 transition-colors">
                        Edit Record
                      </button>
                    </div>
                  </div>
                </div>

                {/* Spacer for empty side */}
                <div className="hidden lg:block lg:w-[45%]" />
              </motion.div>
            ))}

            <div className="flex justify-center pt-12">
               <motion.div
                whileHover={{ scale: 1.1 }}
                className="w-16 h-16 rounded-full border-2 border-dashed border-white/10 flex items-center justify-center text-white/20 hover:text-accent/50 hover:border-accent/20 cursor-pointer transition-all"
               >
                <Plus className="w-8 h-8" />
               </motion.div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
