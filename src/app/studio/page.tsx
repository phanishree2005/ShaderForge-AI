"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Navbar } from '@/components/Navbar';
import { 
  Sparkles, 
  Send, 
  Book, 
  History, 
  Settings, 
  Save, 
  Download, 
  Volume2, 
  Maximize2,
  ChevronRight,
  Plus,
  Loader2,
  Trash2,
  Eraser,
  Undo,
  Type
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function StudioPage() {
  const [content, setContent] = useState(`# Prologue: The Lost Light\n\nRain poured across the silent streets of Neo City.\n\nA young boy named Kael stood under a flickering neon sign, holding a small glowing crystal he had found near the old underground tunnels.\n\nThe crystal pulsed softly in his hand.\n\nSuddenly, every light in the city went dark.\n\nCars stopped.\n\nScreens turned black.\n\nPeople looked up in fear.\n\nThen a strange voice echoed from the crystal.\n\n> “The gate is opening.”\n\nKael’s heart raced.\n\nBefore he could move, a massive glowing crack appeared in the sky above the city.\n\nSomething was coming through.`);
  const [title, setTitle] = useState("The Lost Light: Prologue");
  const [isGenerating, setIsGenerating] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [tone, setTone] = useState("Cinematic");
  const [intensity, setIntensity] = useState(50);
  const editorRef = useRef<HTMLTextAreaElement>(null);

  const handleGenerate = async () => {
    setIsGenerating(true);
    // Simulation of AI generation
    setTimeout(() => {
      setContent(prev => prev + "\n\nThe shadows danced across the obsidian floor as the Oracle began her final incantation. 'The threads of fate,' she whispered, 'are finally fraying.'");
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <main className="flex-1 flex flex-col h-screen bg-[#020205] overflow-hidden">
      <Navbar />
      
      <div className="flex-1 flex pt-[88px]">
        {/* Navigation Sidebar */}
        <div className={sidebarOpen ? "w-64 border-r border-white/5 p-4 flex flex-col gap-4" : "w-0 overflow-hidden"}>
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Story Structure</span>
            <button className="p-1 hover:bg-white/5 rounded text-accent"><Plus className="w-4 h-4" /></button>
          </div>
          
          <div className="space-y-2">
            <SceneLink active title="Prologue: The Fracture" />
            <SceneLink title="Chapter 1: Neon Whispers" />
            <SceneLink title="Chapter 2: The Void Engine" />
          </div>

          <div className="mt-auto glass p-4 rounded-xl space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-foreground/40">Words</span>
              <span className="font-mono text-accent">1,248</span>
            </div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-accent w-1/3" />
            </div>
            <p className="text-[10px] text-foreground/20 text-center uppercase tracking-tighter">Draft 0.4 - Local Cache Only</p>
          </div>
        </div>

        {/* Main Editor Area */}
        <div className="flex-1 flex flex-col relative bg-[#050508]/50">
          <div className="h-14 border-b border-white/5 flex items-center justify-between px-6 bg-[#020205]">
            <div className="flex items-center gap-4">
              <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-white/5 rounded-lg">
                <ChevronRight className={sidebarOpen ? "w-4 h-4 rotate-180 transition-transform" : "w-4 h-4 transition-transform"} />
              </button>
              <input 
                value={title} 
                onChange={(e) => setTitle(e.target.value)}
                className="bg-transparent border-none outline-none font-bold text-lg text-foreground/80 placeholder:text-foreground/20"
              />
            </div>
            <div className="flex items-center gap-2">
              <ToolbarButton icon={Undo} />
              <ToolbarButton icon={Save} label="Save" />
              <ToolbarButton icon={Download} label="Export" />
              <div className="w-[1px] h-6 bg-white/5 mx-2" />
              <button className="bg-accent/10 text-accent px-4 py-1.5 rounded-lg text-xs font-bold border border-accent/20 hover:bg-accent/20 transition-all flex items-center gap-2">
                <Sparkles className="w-3 h-3" /> Forge Options
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-12 lg:px-24">
            <div className="max-w-3xl mx-auto space-y-8">
              <textarea
                ref={editorRef}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Once upon a time in a world of ink and light..."
                className="w-full bg-transparent border-none outline-none resize-none text-xl leading-relaxed text-foreground/80 placeholder:text-foreground/10 h-[70vh] font-serif"
              />
            </div>
          </div>

          {/* AI Prompt Bar */}
          <div className="p-6 bg-gradient-to-t from-black to-transparent">
            <div className="max-w-4xl mx-auto relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-accent via-secondary to-pink-500 rounded-2xl opacity-20 blur group-hover:opacity-40 transition duration-500" />
              <div className="relative glass rounded-2xl border-white/10 p-2 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
                  <Sparkles className="w-5 h-5" />
                </div>
                <input 
                  placeholder="Tell the Muse what happens next..."
                  className="flex-1 bg-transparent border-none outline-none text-sm text-foreground/80"
                />
                <button 
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="bg-accent text-background px-6 py-2 rounded-xl font-bold text-sm flex items-center gap-2 disabled:opacity-50"
                >
                  {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  {isGenerating ? "Forging..." : "Forge"}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* AI Control Sidebar */}
        <div className="w-80 border-l border-white/5 p-6 flex flex-col gap-8 bg-[#020205]">
          <div>
            <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest block mb-4">Genre Engine</span>
            <div className="grid grid-cols-2 gap-2">
              <ModeButton active label="Cyberpunk" />
              <ModeButton label="Dark Fantasy" />
              <ModeButton label="Space Opera" />
              <ModeButton label="Eldritch" />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-4">
              <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Story Pacing</span>
              <span className="text-xs text-accent font-mono">{intensity}%</span>
            </div>
            <input 
              type="range" 
              value={intensity} 
              onChange={(e) => setIntensity(parseInt(e.target.value))}
              className="w-full accent-accent bg-white/5 rounded-lg appearance-none h-1.5 cursor-pointer" 
            />
            <div className="flex justify-between text-[8px] text-foreground/20 mt-2 uppercase">
              <span>Meditative</span>
              <span>Chaotic</span>
            </div>
          </div>

          <div className="flex-1 flex flex-col">
            <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest block mb-4">AI Context</span>
            <div className="flex-1 glass border-dashed border-white/5 rounded-2xl flex flex-col items-center justify-center p-6 text-center">
              <History className="w-8 h-8 text-foreground/10 mb-4" />
              <p className="text-xs text-foreground/40">The AI Memory Engine is tracking characters and lore.</p>
              <button className="mt-4 text-[10px] font-bold text-accent uppercase hover:underline">View Lorebook</button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

const SceneLink = ({ title, active }: any) => (
  <div className={cn(
    "p-3 rounded-xl flex items-center gap-3 cursor-pointer transition-all",
    active ? "bg-accent/10 text-accent border border-accent/20" : "hover:bg-white/5 text-foreground/40"
  )}>
    <Book className={cn("w-4 h-4", active ? "text-accent" : "text-foreground/20")} />
    <span className="text-sm font-medium truncate">{title}</span>
  </div>
);

const ToolbarButton = ({ icon: Icon, label }: any) => (
  <button className="p-2 hover:bg-white/5 rounded-lg transition-colors flex items-center gap-2 group">
    <Icon className="w-4 h-4 text-foreground/40 group-hover:text-foreground transition-colors" />
    {label && <span className="text-xs text-foreground/40 group-hover:text-foreground transition-colors font-medium">{label}</span>}
  </button>
);

const ModeButton = ({ label, active }: any) => (
  <button className={cn(
    "px-3 py-2 rounded-lg text-[10px] font-bold uppercase tracking-tight transition-all",
    active ? "bg-accent text-background" : "bg-white/5 text-foreground/40 hover:bg-white/10"
  )}>
    {label}
  </button>
);
