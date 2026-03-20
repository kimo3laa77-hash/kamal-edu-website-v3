'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { BookOpen, LogOut } from 'lucide-react';
import { useAuth } from './auth-provider';
import { auth } from '@/firebase';
import { signOut } from 'firebase/auth';

export function Navbar() {
  const { user, loading } = useAuth();

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Error signing out', error);
    }
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 backdrop-blur-md bg-[#050505]/50 border-b border-white/5"
    >
      <Link href="/" className="flex items-center gap-2 group">
        <div className="p-2 rounded-xl bg-violet-500/10 text-violet-500 group-hover:bg-violet-500/20 transition-colors">
          <BookOpen className="w-5 h-5" />
        </div>
        <span className="font-outfit font-semibold text-lg tracking-tight">EduSaaS</span>
      </Link>

      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-400">
        <Link href="/#features" className="hover:text-white transition-colors">Features</Link>
        <Link href="/#how-it-works" className="hover:text-white transition-colors">How it Works</Link>
        <Link href="/#roles" className="hover:text-white transition-colors">Roles</Link>
      </div>

      <div className="flex items-center gap-4">
        {!loading && user ? (
          <>
            <Link href="/dashboard" className="text-sm font-medium text-neutral-400 hover:text-white transition-colors hidden sm:block">
              Dashboard
            </Link>
            <button
              onClick={handleSignOut}
              className="relative flex items-center gap-2 px-4 py-2 text-sm font-medium text-white rounded-full overflow-hidden group bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="relative z-10">Sign Out</span>
            </button>
          </>
        ) : (
          <>
            <Link href="/login" className="text-sm font-medium text-neutral-400 hover:text-white transition-colors hidden sm:block">
              Log in
            </Link>
            <Link
              href="/login"
              className="relative px-4 py-2 text-sm font-medium text-white rounded-full overflow-hidden group bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
            >
              <span className="relative z-10">Get Started</span>
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-violet-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>
          </>
        )}
      </div>
    </motion.nav>
  );
}
