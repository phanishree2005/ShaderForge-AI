"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/Navbar';
import { ShaderCanvas } from '@/components/ShaderCanvas';
import { DEFAULT_SHADER, GALAXY_SHADER } from '@/lib/templates';
import { UI_TEXT } from '@/constants/ui';
import { 
  Cpu, 
  Layers, 
  Maximize2, 
  Play, 
  Share2, 
  Sparkles, 
  Zap,
  ArrowRight,
  Terminal,
  Code2
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Home() {
  const [activeShader, setActiveShader] = useState(GALAXY_SHADER);

  return (
    <main className="relative flex-1 flex flex-col pt-24">
      <Navbar />

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center py-12 lg:py-24">
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 glass px-3 py-1 rounded-full border-accent/20">
            <Sparkles className="w-4 h-4 text-accent animate-pulse" />
            <span className="text-xs font-semibold text-accent tracking-wider uppercase">AI-Powered Rendering Engine</span>
          </div>

          <h1 className="text-6xl lg:text-8xl font-black tracking-tighter leading-[0.9]">
            Forge the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-secondary neon-text">Future of Pixels</span>
          </h1>

          <p className="text-lg text-foreground/60 max-w-lg leading-relaxed">
            {UI_TEXT.description}
          </p>

          <div className="flex flex-wrap gap-4">
            <Link href="/forge">
              <button className="flex items-center gap-2 bg-accent text-background px-8 py-4 rounded-2xl font-bold text-lg hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(0,242,255,0.4)]">
                {UI_TEXT.buttons.startBuilding}
                <ArrowRight className="w-5 h-5" />
              </button>
            </Link>
            <Link href="/explore">
              <button className="flex items-center gap-2 glass px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white/5 transition-all border-white/10">
                {UI_TEXT.buttons.exploreGallery}
              </button>
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-6 pt-8">
            <FeatureItem icon={Cpu} label="AI Optimized" />
            <FeatureItem icon={Layers} label="Real-time" />
            <FeatureItem icon={Share2} label="Collaborative" />
          </div>
        </motion.div>

        {/* Interactive Preview Section */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="relative group"
        >
          {/* Decorative frames */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-accent to-secondary rounded-[2.5rem] opacity-30 blur group-hover:opacity-50 transition duration-1000"></div>
          
          <div className="relative glass rounded-[2.5rem] overflow-hidden aspect-square border-white/10 shadow-2xl">
            <ShaderCanvas 
              code={activeShader} 
              className="w-full h-full"
            />
            
            {/* Overlay UI */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
              <div className="absolute bottom-8 left-8 right-8 flex items-center justify-between pointer-events-auto">
                <div className="flex items-center gap-3">
                  <Link href="/forge" className="w-12 h-12 rounded-full glass border-white/20 flex items-center justify-center hover:scale-110 transition-transform cursor-pointer pointer-events-auto">
                    <Play className="w-6 h-6 text-accent fill-current" />
                  </Link>
                  <div>
                    <h3 className="font-bold text-white">Quantum Void</h3>
                    <p className="text-xs text-white/60">by @ShaderMage</p>
                  </div>
                </div>
                <div className="flex gap-2 pointer-events-auto">
                  <Link href="/forge"><IconButton icon={Maximize2} /></Link>
                  <Link href="/forge"><IconButton icon={Code2} /></Link>
                </div>
              </div>
            </div>

            {/* AI Prompt Mockup */}
            <div className="absolute top-8 left-8 right-8 pointer-events-none">
              <motion.div 
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1 }}
                className="glass rounded-xl px-4 py-3 border-accent/30 flex items-center gap-3 pointer-events-auto"
              >
                <Terminal className="w-4 h-4 text-accent" />
                <span className="text-sm text-foreground/80 font-mono">"Create a futuristic neon galaxy with spiral motion..."</span>
                <div className="ml-auto flex items-center gap-1 bg-accent/20 text-accent px-2 py-0.5 rounded text-[10px] font-bold">
                  AI
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Stats/Social Proof */}
      <div className="border-y border-white/5 bg-white/[0.02] py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-between gap-8 items-center opacity-40 grayscale hover:grayscale-0 transition-all">
          <span className="text-2xl font-bold font-mono">STARDUST.IO</span>
          <span className="text-2xl font-bold font-mono">VERTEX_CORP</span>
          <span className="text-2xl font-bold font-mono">RENDER_LABS</span>
          <span className="text-2xl font-black font-mono tracking-tighter">SHADER_FORGE</span>
        </div>
      </div>
    </main>
  );
}

const FeatureItem = ({ icon: Icon, label }: { icon: any, label: string }) => (
  <div className="space-y-2">
    <div className="w-10 h-10 rounded-xl glass border-white/5 flex items-center justify-center text-accent">
      <Icon className="w-5 h-5" />
    </div>
    <p className="text-xs font-bold text-foreground/40 uppercase tracking-widest">{label}</p>
  </div>
);

const IconButton = ({ icon: Icon }: { icon: any }) => (
  <div className="w-10 h-10 rounded-xl glass border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors cursor-pointer">
    <Icon className="w-5 h-5" />
  </div>
);
