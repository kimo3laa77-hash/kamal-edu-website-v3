'use client';

import { useAuth } from '@/components/auth-provider';
import { motion } from 'motion/react';
import { BookOpen, LogOut, User, Settings, LayoutDashboard } from 'lucide-react';
import Link from 'next/link';
import { auth } from '@/firebase';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Dashboard() {
  const { user, loading, role } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      router.push('/');
    } catch (error) {
      console.error('Error signing out', error);
    }
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#050505]">
        <div className="w-8 h-8 border-4 border-violet-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 bg-white/[0.02] p-6 hidden md:flex flex-col">
        <Link href="/" className="flex items-center gap-2 group mb-12">
          <div className="p-2 rounded-xl bg-violet-500/10 text-violet-500 group-hover:bg-violet-500/20 transition-colors">
            <BookOpen className="w-5 h-5" />
          </div>
          <span className="font-outfit font-semibold text-lg tracking-tight text-white">EduSaaS</span>
        </Link>

        <nav className="flex-1 space-y-2">
          <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-violet-500/10 text-violet-400 font-medium transition-colors">
            <LayoutDashboard className="w-5 h-5" />
            Dashboard
          </Link>
          <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-neutral-400 hover:text-white hover:bg-white/5 font-medium transition-colors">
            <User className="w-5 h-5" />
            Profile
          </Link>
          <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-neutral-400 hover:text-white hover:bg-white/5 font-medium transition-colors">
            <Settings className="w-5 h-5" />
            Settings
          </Link>
        </nav>

        <button
          onClick={handleSignOut}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-neutral-400 hover:text-red-400 hover:bg-red-500/10 font-medium transition-colors mt-auto"
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 md:p-12 overflow-y-auto">
        <header className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-3xl font-outfit font-bold text-white mb-2">Welcome back, {user.displayName?.split(' ')[0] || 'User'}!</h1>
            <p className="text-neutral-400">Here&apos;s what&apos;s happening with your courses today.</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-violet-300 capitalize">
              Role: {role || 'Loading...'}
            </div>
            {user.photoURL ? (
              <img src={user.photoURL} alt="Profile" className="w-10 h-10 rounded-full border border-white/10" referrerPolicy="no-referrer" />
            ) : (
              <div className="w-10 h-10 rounded-full bg-violet-500/20 flex items-center justify-center text-violet-400 font-bold">
                {user.email?.[0].toUpperCase()}
              </div>
            )}
          </div>
        </header>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          {/* Stats Cards */}
          <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/5 backdrop-blur-xl">
            <div className="text-neutral-400 text-sm font-medium mb-2">Enrolled Courses</div>
            <div className="text-4xl font-outfit font-bold text-white">4</div>
          </div>
          <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/5 backdrop-blur-xl">
            <div className="text-neutral-400 text-sm font-medium mb-2">Completed Quizzes</div>
            <div className="text-4xl font-outfit font-bold text-white">12</div>
          </div>
          <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/5 backdrop-blur-xl">
            <div className="text-neutral-400 text-sm font-medium mb-2">Average Score</div>
            <div className="text-4xl font-outfit font-bold text-emerald-400">92%</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="p-8 rounded-3xl bg-gradient-to-br from-violet-500/10 to-indigo-500/5 border border-violet-500/20 backdrop-blur-xl"
        >
          <h2 className="text-2xl font-outfit font-bold text-white mb-4">Continue Learning</h2>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium text-white mb-1">Advanced React Patterns</h3>
              <p className="text-neutral-400 text-sm">Module 4: Custom Hooks</p>
            </div>
            <button className="px-6 py-3 rounded-full bg-white text-black font-semibold text-sm hover:scale-105 active:scale-95 transition-all">
              Resume Course
            </button>
          </div>
          <div className="mt-6 w-full h-2 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 w-[65%]" />
          </div>
        </motion.div>
      </main>
    </div>
  );
}
