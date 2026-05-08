"use client";

import React, { useEffect, useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { useSession } from "next-auth/react";
import { 
  Box, 
  Loader2, 
  Plus, 
  Trash2, 
  Play, 
  Clock,
  LayoutGrid
} from 'lucide-react';
import { ShaderCanvas } from '@/components/ShaderCanvas';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function WorkshopPage() {
  const { data: session, status } = useSession();
  const [shaders, setShaders] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/forge");
    }

    const fetchMyShaders = async () => {
      if (!session?.user?.email) return;
      
      try {
        const res = await fetch('/api/shaders');
        const data = await res.json();
        if (data.success) {
          setShaders(data.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (status === "authenticated") {
      fetchMyShaders();
    }
  }, [status, session, router]);

  if (status === "loading" || loading) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-background">
        <Loader2 className="w-10 h-10 text-accent animate-spin" />
        <p className="mt-4 text-foreground/40 font-mono text-sm tracking-widest">Synchronizing Workshop...</p>
      </div>
    );
  }

  return (
    <main className="flex-1 flex flex-col pt-24 min-h-screen bg-[#020205]">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-6 w-full py-12">
        <div className="flex items-center justify-between mb-16">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-[2rem] glass border border-accent/20 flex items-center justify-center text-accent shadow-[0_0_20px_rgba(0,242,255,0.2)]">
              <LayoutGrid className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-5xl font-black tracking-tighter">My <span className="text-accent">Workshop</span></h1>
              <p className="text-foreground/40 mt-1">Manage your private collection of digital artifacts.</p>
            </div>
          </div>

          <Link href="/forge">
            <button className="bg-accent text-background px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-xl">
              <Plus className="w-5 h-5" /> Forge New Shader
            </button>
          </Link>
        </div>

        {shaders.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {shaders.map((shader: any) => (
              <div key={shader._id} className="group relative glass rounded-[2.5rem] overflow-hidden border-white/5 hover:border-accent/30 transition-all bg-[#050508]">
                <div className="aspect-video relative overflow-hidden">
                  <ShaderCanvas code={shader.code} className="w-full h-full scale-110 group-hover:scale-100 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                     <Link href={`/forge?id=${shader._id}`}>
                        <button className="w-12 h-12 rounded-full bg-accent text-background flex items-center justify-center hover:scale-110 transition-all">
                           <Play className="w-6 h-6 fill-current" />
                        </button>
                     </Link>
                     <button className="w-12 h-12 rounded-full bg-white/5 text-red-400 hover:bg-red-500 hover:text-white flex items-center justify-center transition-all">
                        <Trash2 className="w-5 h-5" />
                     </button>
                  </div>
                </div>
                
                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold truncate group-hover:text-accent transition-colors">{shader.name}</h3>
                    <div className="flex items-center gap-1.5 text-[10px] text-foreground/20 font-mono uppercase">
                      <Clock className="w-3 h-3" />
                      {new Date(shader.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <div className="px-3 py-1 rounded-full bg-white/5 border border-white/5 text-[10px] font-bold text-foreground/40 uppercase">
                      GLSL ES 3.0
                    </div>
                    <div className="px-3 py-1 rounded-full bg-accent/5 border border-accent/10 text-[10px] font-bold text-accent uppercase">
                      AI Assisted
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-32 flex flex-col items-center justify-center glass rounded-[3rem] border-dashed border-white/10 text-center">
            <Box className="w-16 h-16 text-foreground/10 mb-6" />
            <h3 className="text-2xl font-bold text-foreground/60 mb-2">Your workshop is empty</h3>
            <p className="text-foreground/30 max-w-sm mb-8 leading-relaxed">
              Every great masterpiece starts with a single line of code. Start forging your first shader today.
            </p>
            <Link href="/forge">
              <button className="bg-white/5 border border-white/10 px-8 py-3 rounded-2xl font-bold text-foreground/60 hover:text-accent hover:border-accent/30 transition-all">
                Initialize Forge
              </button>
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
