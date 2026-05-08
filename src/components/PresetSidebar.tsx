"use client";

import React from 'react';
import { 
  Dna, 
  Waves, 
  CircleDot, 
  Wind, 
  Sparkles, 
  Cloud,
  Layers,
  Search
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useShaderStore } from '@/store/useShaderStore';

const PRESETS = [
  {
    category: "Noise & Chaos",
    items: [
      { name: "Perlin Noise 2D", icon: Waves, code: "\nfloat noise(vec2 p) {\n    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);\n}\n" },
      { name: "Voronoi Cells", icon: CircleDot, code: "\nvec2 hash2(vec2 p) {\n    return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453123);\n}\n" },
    ]
  },
  {
    category: "Patterns",
    items: [
      { name: "Infinite Grid", icon: Layers, code: "\nvec3 grid(vec2 uv) {\n    vec2 g = abs(fract(uv - 0.5) - 0.5) / fwidth(uv);\n    return vec3(1.0 - min(g.x, g.y));\n}\n" },
      { name: "Pulsing Glow", icon: Sparkles, code: "\nfloat glow(float d, float r) {\n    return r / d;\n}\n" },
    ]
  },
  {
    category: "Natural FX",
    items: [
      { name: "Liquid Flow", icon: Wind, code: "\nvec2 flow(vec2 uv, float t) {\n    uv.x += sin(uv.y * 10.0 + t) * 0.1;\n    return uv;\n}\n" },
      { name: "Cloud Density", icon: Cloud, code: "\nfloat fbm(vec2 p) {\n    float f = 0.0, a = 0.5;\n    for(int i=0; i<5; i++) { f += a*noise(p); p *= 2.0; a *= 0.5; }\n    return f;\n}\n" },
    ]
  }
];

export const PresetSidebar = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const { code, setCode } = useShaderStore();

  const injectCode = (presetCode: string) => {
    // Basic injection: find last include or start of mainImage
    const mainImagePos = code.indexOf('void mainImage');
    if (mainImagePos !== -1) {
      const newCode = code.slice(0, mainImagePos) + presetCode + "\n" + code.slice(mainImagePos);
      setCode(newCode);
    } else {
      setCode(code + presetCode);
    }
  };

  return (
    <motion.div
      initial={{ x: -300 }}
      animate={{ x: isOpen ? 0 : -300 }}
      className="absolute left-0 top-0 bottom-0 w-72 glass border-r border-white/5 z-30 flex flex-col"
    >
      <div className="p-4 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Dna className="w-4 h-4 text-accent" />
          <span className="font-bold text-sm tracking-tight">DNA Library</span>
        </div>
        <button onClick={onClose} className="text-foreground/40 hover:text-foreground">
          <Search className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-8 no-scrollbar">
        {PRESETS.map((group) => (
          <div key={group.category} className="space-y-3">
            <h4 className="text-[10px] font-bold text-foreground/20 uppercase tracking-widest px-2">
              {group.category}
            </h4>
            <div className="space-y-1">
              {group.items.map((item) => (
                <button
                  key={item.name}
                  onClick={() => injectCode(item.code)}
                  className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-accent/10 group transition-all text-left"
                >
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-foreground/40 group-hover:text-accent transition-colors">
                    <item.icon className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-medium text-foreground/60 group-hover:text-foreground">
                    {item.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-white/5">
        <div className="bg-accent/5 rounded-xl p-3 border border-accent/10">
          <p className="text-[10px] text-accent/60 leading-relaxed italic">
            "Click a DNA block to inject optimized GLSL math into your current shader."
          </p>
        </div>
      </div>
    </motion.div>
  );
};
