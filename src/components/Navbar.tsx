"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Box, 
  Command, 
  Search, 
  User as UserIcon, 
  Zap, 
  LogOut, 
  Library,
  Sparkles,
  Key
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { SearchModal } from './SearchModal';
import { useSession, signIn, signOut } from "next-auth/react";

export const Navbar = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { data: session, status } = useSession();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <motion.nav 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
      >
        <div className="max-w-7xl mx-auto glass rounded-2xl px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center shadow-[0_0_15px_rgba(0,242,255,0.4)] group-hover:scale-110 transition-transform">
                <Box className="w-5 h-5 text-background fill-current" />
              </div>
              <span className="text-xl font-bold tracking-tight neon-text">ShaderForge <span className="text-accent/80">AI</span></span>
            </Link>

            <div className="hidden md:flex items-center gap-6">
              <NavLink href="/explore">Explore</NavLink>
              <NavLink href="/forge">Forge</NavLink>
              {session && <NavLink href="/workshop">My Workshop</NavLink>}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div 
              onClick={() => setIsSearchOpen(true)}
              className="hidden lg:flex items-center gap-2 glass px-3 py-1.5 rounded-xl border-white/5 cursor-pointer group"
            >
              <Search className="w-4 h-4 text-foreground/40 group-hover:text-accent transition-colors" />
              <span className="text-sm text-foreground/40 group-hover:text-foreground transition-colors">Search shaders...</span>
              <div className="flex items-center gap-1 bg-white/5 px-1.5 py-0.5 rounded border border-white/10 ml-2">
                <Command className="w-3 h-3 text-foreground/40" />
                <span className="text-[10px] text-foreground/40 font-mono">K</span>
              </div>
            </div>

            {status === "authenticated" ? (
              <div className="relative">
                <button 
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="w-10 h-10 rounded-full glass border border-white/10 overflow-hidden hover:border-accent/50 transition-all flex items-center justify-center"
                >
                  {session.user?.image ? (
                    <img src={session.user.image} alt="User" className="w-full h-full object-cover" />
                  ) : (
                    <UserIcon className="w-5 h-5 text-foreground/60" />
                  )}
                </button>

                <AnimatePresence>
                  {showUserMenu && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full right-0 mt-3 w-56 glass rounded-2xl border-white/10 p-2 shadow-2xl"
                    >
                      <div className="px-3 py-2 mb-2 border-b border-white/5">
                        <p className="text-sm font-bold truncate">{session.user?.name}</p>
                        <p className="text-[10px] text-foreground/40 truncate">{session.user?.email}</p>
                      </div>
                      <UserMenuItem icon={Library} label="My Workshop" href="/workshop" onClick={() => setShowUserMenu(false)} />
                      <UserMenuItem icon={Sparkles} label="Pro Settings" href="/settings" onClick={() => setShowUserMenu(false)} />
                      <button 
                        onClick={() => signOut()}
                        className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-red-500/10 text-red-400 transition-all text-sm font-medium mt-1"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <button 
                onClick={() => signIn('github')}
                className="flex items-center gap-2 bg-white text-background px-4 py-2 rounded-xl font-bold text-sm hover:scale-105 active:scale-95 transition-all"
              >
                <Key className="w-4 h-4" />
                Sign In
              </button>
            )}

            <Link href="/forge">
              <button className="flex items-center gap-2 bg-accent text-background px-4 py-2 rounded-xl font-semibold text-sm hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(0,242,255,0.3)]">
                <Zap className="w-4 h-4 fill-current" />
                Start Creating
              </button>
            </Link>
          </div>
        </div>
      </motion.nav>
    </>
  );
};

const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link 
    href={href} 
    className="text-sm font-medium text-foreground/60 hover:text-accent transition-colors relative group"
  >
    {children}
    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all group-hover:w-full" />
  </Link>
);

const UserMenuItem = ({ icon: Icon, label, href, onClick }: any) => (
  <Link 
    href={href} 
    onClick={onClick}
    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/5 text-foreground/60 hover:text-foreground transition-all text-sm font-medium"
  >
    <Icon className="w-4 h-4" />
    {label}
  </Link>
);
