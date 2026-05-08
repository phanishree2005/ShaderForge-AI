import React from 'react';
import Link from 'next/link';
import { Box, Code2, Share2, Globe } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="border-t border-white/5 bg-black/40 py-12 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-accent flex items-center justify-center">
              <Box className="w-5 h-5 text-background fill-current" />
            </div>
            <span className="text-xl font-bold tracking-tight">ShaderForge AI</span>
          </div>
          <p className="text-sm text-foreground/40 leading-relaxed">
            Empowering the next generation of graphics programmers with AI-assisted real-time rendering tools.
          </p>
        </div>

        <div>
          <h4 className="font-bold mb-4">Platform</h4>
          <ul className="space-y-2">
            <li><Link href="/forge" className="text-sm text-foreground/40 hover:text-accent transition-colors">Forge IDE</Link></li>
            <li><Link href="/explore" className="text-sm text-foreground/40 hover:text-accent transition-colors">Explore Gallery</Link></li>
            <li><Link href="/docs" className="text-sm text-foreground/40 hover:text-accent transition-colors">Documentation</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4">Company</h4>
          <ul className="space-y-2">
            <li><Link href="#" className="text-sm text-foreground/40 hover:text-accent transition-colors">About Us</Link></li>
            <li><Link href="#" className="text-sm text-foreground/40 hover:text-accent transition-colors">Privacy Policy</Link></li>
            <li><Link href="#" className="text-sm text-foreground/40 hover:text-accent transition-colors">Terms of Service</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4">Connect</h4>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-lg glass flex items-center justify-center hover:text-accent transition-colors">
              <Code2 className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-lg glass flex items-center justify-center hover:text-accent transition-colors">
              <Share2 className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-lg glass flex items-center justify-center hover:text-accent transition-colors">
              <Globe className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto pt-12 mt-12 border-t border-white/5 text-center text-xs text-foreground/20">
        © 2026 ShaderForge AI. All rights reserved. Built with precision and pixels.
      </div>
    </footer>
  );
};
