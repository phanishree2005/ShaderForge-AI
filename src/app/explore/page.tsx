"use client";

import React, { useEffect, useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Compass, Loader2 } from 'lucide-react';
import { ShaderCanvas } from '@/components/ShaderCanvas';
import Link from 'next/link';

export default function ExplorePage() {
  const [shaders, setShaders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchShaders = async () => {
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
    fetchShaders();
  }, []);

  return (
    <main className="flex-1 flex flex-col pt-24 pb-20">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 w-full mt-12">
        <div className="flex items-center gap-4 mb-12">
          <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
            <Compass className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-4xl font-bold">Community Gallery</h1>
            <p className="text-foreground/40">Discover stunning shaders forged by creators worldwide.</p>
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <Loader2 className="w-8 h-8 text-accent animate-spin" />
            <p className="text-foreground/40 font-mono text-sm">Synchronizing with the Forge...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {shaders.map((shader: any) => (
              <div key={shader._id} className="group relative glass rounded-[2rem] overflow-hidden border-white/5 hover:border-accent/30 transition-all">
                <div className="aspect-video bg-black relative">
                  <ShaderCanvas code={shader.code} className="w-full h-full" />
                </div>
                <div className="p-6 bg-gradient-to-t from-black/80 to-transparent">
                  <h3 className="font-bold text-lg mb-1 truncate">{shader.name}</h3>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-foreground/40">Created {new Date(shader.createdAt).toLocaleDateString()}</p>
                    <Link href={`/forge?id=${shader._id}`}>
                      <button className="text-xs font-bold text-accent hover:underline">Open in Forge</button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
            
            {shaders.length === 0 && (
              <div className="col-span-full py-24 text-center glass rounded-3xl border-dashed border-white/10">
                <p className="text-foreground/40">The gallery is empty. Be the first to forge a masterpiece!</p>
                <Link href="/forge">
                  <button className="mt-4 bg-accent text-background px-6 py-2 rounded-xl font-bold hover:scale-105 transition-all">
                    Start Forging
                  </button>
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
