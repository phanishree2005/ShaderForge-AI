"use client";

import React, { useState } from 'react';
import { Editor } from '@/components/Editor';
import { ShaderCanvas } from '@/components/ShaderCanvas';
import { useShaderStore } from '@/store/useShaderStore';
import { 
  Box, 
  ChevronRight, 
  Download, 
  MessageSquare, 
  Play, 
  Save, 
  Settings, 
  Share2, 
  Sparkles, 
  Terminal,
  Layers,
  History,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { UI_TEXT } from '@/constants/ui';
import { PresetSidebar } from '@/components/PresetSidebar';
import { Dna } from 'lucide-react';

export default function ForgePage() {
  const { code, setCode, name, error, setError } = useShaderStore();
  const [showAI, setShowAI] = useState(true);
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showPresets, setShowPresets] = useState(false);

  const handleGenerateAI = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    try {
      const response = await fetch('/api/forge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          prompt, 
          currentCode: code,
          mode: 'generate' 
        }),
      });
      
      const data = await response.json();
      if (data.result) {
        setCode(data.result);
      } else if (data.error) {
        alert(data.error);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const response = await fetch('/api/shaders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, code }),
      });
      const data = await response.json();
      if (data.success) {
        alert("Shader saved successfully!");
      } else {
        alert("Error saving shader: " + data.error);
      }
    } catch (err: any) {
      alert("Error: " + err.message);
    } finally {
      setIsSaving(false);
    }
  };
  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([code], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${name.toLowerCase().replace(/\s+/g, '-') || 'shader'}.glsl`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden">
      {/* IDE Toolbar */}
      <header className="h-14 border-b border-white/5 flex items-center justify-between px-4 glass">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 rounded bg-accent flex items-center justify-center">
            <Box className="w-5 h-5 text-background" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-foreground/40 text-sm">Projects</span>
            <ChevronRight className="w-4 h-4 text-foreground/20" />
            <input 
              value={name}
              className="bg-transparent border-none outline-none font-semibold text-sm focus:text-accent transition-colors"
              onChange={(e) => useShaderStore.getState().setName(e.target.value)}
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <ToolbarButton icon={History} label={UI_TEXT.buttons.history} onClick={() => alert("History feature coming soon!")} />
          <div className="h-4 w-px bg-white/10 mx-1" />
          <ToolbarButton icon={Share2} label={UI_TEXT.buttons.share} onClick={() => alert("Sharing feature coming soon!")} />
          <button 
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-2 bg-accent/10 text-accent px-3 py-1.5 rounded-lg text-sm font-semibold hover:bg-accent hover:text-background transition-all disabled:opacity-50"
          >
            <Save className={cn("w-4 h-4", isSaving && "animate-spin")} />
            {isSaving ? "Saving..." : UI_TEXT.buttons.saveDraft}
          </button>
        </div>
      </header>

      {/* Main Workspace Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <aside className="w-16 border-r border-white/5 flex flex-col items-center py-4 gap-4 glass z-10">
          <SideButton 
            icon={Dna} 
            active={showPresets} 
            onClick={() => setShowPresets(!showPresets)} 
          />
          <SideButton icon={Layers} />
          <SideButton icon={Terminal} />
          <SideButton icon={Info} />
          <div className="mt-auto">
            <SideButton icon={Settings} />
          </div>
        </aside>

        {/* Editor Area */}
        <div className="flex-1 flex flex-col min-w-0">
          <div className="flex-1 relative">
            <Editor />
            
            <PresetSidebar isOpen={showPresets} onClose={() => setShowPresets(false)} />
            
            {/* AI Floating Panel */}
            <AnimatePresence>
              {showAI && (
                <motion.div
                  initial={{ x: 300, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: 300, opacity: 0 }}
                  className="absolute right-4 top-4 bottom-4 w-80 glass rounded-2xl border-accent/20 flex flex-col shadow-2xl z-20"
                >
                  <div className="p-4 border-b border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-accent" />
                      <span className="font-bold text-sm">{UI_TEXT.ai.panelTitle}</span>
                    </div>
                    <button onClick={() => setShowAI(false)} className="text-foreground/40 hover:text-foreground">
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
                    <div className="glass-border rounded-xl p-3 bg-white/5">
                      <p className="text-xs text-foreground/60 leading-relaxed italic">
                        "{UI_TEXT.ai.welcomeMessage}"
                      </p>
                    </div>

                    {isGenerating && (
                      <div className="flex items-center gap-2 p-3 glass rounded-xl animate-pulse">
                        <div className="w-2 h-2 rounded-full bg-accent animate-ping" />
                        <span className="text-xs text-accent">{UI_TEXT.ai.generating}</span>
                      </div>
                    )}
                  </div>

                  <div className="p-4 border-t border-white/5">
                    <div className="relative">
                      <textarea 
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder={UI_TEXT.ai.placeholder}
                        className="w-full bg-white/5 border border-white/10 rounded-xl p-3 pr-10 text-sm outline-none focus:border-accent/50 transition-colors resize-none h-24"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && e.ctrlKey) handleGenerateAI();
                        }}
                      />
                      <button 
                        onClick={handleGenerateAI}
                        disabled={isGenerating}
                        className="absolute bottom-3 right-3 p-1.5 bg-accent text-background rounded-lg hover:scale-105 active:scale-95 disabled:opacity-50 disabled:scale-100 transition-all"
                      >
                        <Sparkles className={cn("w-4 h-4 fill-current", isGenerating && "animate-spin")} />
                      </button>
                    </div>
                    <p className="text-[10px] text-foreground/30 mt-2 text-center">Press Ctrl + Enter to generate</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            
            {/* AI Toggle */}
            {!showAI && (
              <button 
                onClick={() => setShowAI(true)}
                className="absolute right-6 top-6 w-12 h-12 rounded-full glass border-accent/20 flex items-center justify-center text-accent hover:scale-110 transition-all z-10 shadow-lg shadow-accent/10"
              >
                <Sparkles className="w-5 h-5 fill-current" />
              </button>
            )}
          </div>

          {/* Console/Error Area */}
          <div className={cn(
            "h-12 border-t flex items-center px-4 gap-4 transition-all",
            error ? "bg-red-500/10 border-red-500/20" : "bg-black/40 border-white/5"
          )}>
            <div className="flex items-center gap-2">
              <div className={cn("w-2 h-2 rounded-full", error ? "bg-red-500" : "bg-green-500")} />
              <span className="text-xs font-mono opacity-60 uppercase">{error ? "Compilation Error" : "Ready"}</span>
            </div>
            {error && <span className="text-xs font-mono text-red-400 truncate">{error}</span>}
          </div>
        </div>

        {/* Preview Area */}
        <div className="w-[40%] min-w-[300px] border-l border-white/5 relative bg-[#010103]">
          <ShaderCanvas 
            code={code} 
            className="w-full h-full"
            onError={setError}
          />
          
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
            <div className="flex items-center gap-2">
              <div className="glass px-2 py-1 rounded text-[10px] font-mono text-white/40">
                1920x1080
              </div>
            </div>
            <div className="flex gap-2 pointer-events-auto">
              <PreviewControl icon={Play} active />
              <PreviewControl icon={Download} onClick={handleDownload} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const ToolbarButton = ({ icon: Icon, label, onClick }: { icon: any, label: string, onClick?: () => void }) => (
  <button 
    onClick={onClick}
    className="p-2 text-foreground/60 hover:text-foreground hover:bg-white/5 rounded-lg transition-all group flex items-center gap-2"
  >
    <Icon className="w-4 h-4" />
    <span className="text-xs font-medium hidden lg:block">{label}</span>
  </button>
);

const SideButton = ({ icon: Icon, active = false, onClick }: { icon: any, active?: boolean, onClick?: () => void }) => (
  <button 
    onClick={onClick}
    className={cn(
    "p-3 rounded-xl transition-all relative group",
    active ? "bg-accent/10 text-accent" : "text-foreground/40 hover:text-foreground hover:bg-white/5"
  )}>
    <Icon className="w-5 h-5" />
    {active && <div className="absolute left-0 top-1/4 bottom-1/4 w-0.5 bg-accent rounded-full" />}
  </button>
);

const PreviewControl = ({ icon: Icon, active = false, onClick }: { icon: any, active?: boolean, onClick?: () => void }) => (
  <button 
    onClick={onClick}
    className={cn(
    "w-8 h-8 rounded-lg glass flex items-center justify-center transition-all",
    active ? "text-accent border-accent/30" : "text-white/60 hover:text-white border-white/5"
  )}>
    <Icon className="w-4 h-4 fill-current" />
  </button>
);
