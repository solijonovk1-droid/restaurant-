"use client";

import { useState } from 'react';
import { useStore } from '@/store/useStore';
import { useRouter } from 'next/navigation';
import { Mail, Lock, LogIn, Globe, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { setUser } = useStore();
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login
    setUser({
        uid: 'user-123',
        email: email,
        displayName: email.split('@')[0],
        role: 'user'
    });
    router.push('/');
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-4 bg-slate-50 dark:bg-zinc-950">
      <div className="absolute top-8 left-8">
          <Link href="/" className="flex items-center gap-2 text-zinc-500 font-bold hover:text-indigo-600 transition-colors">
              <ArrowLeft className="w-5 h-5" />
              Bosh sahifaga qaytish
          </Link>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white dark:bg-zinc-900 rounded-[3rem] p-10 shadow-2xl border border-zinc-100 dark:border-zinc-800"
      >
        <div className="text-center mb-10">
            <div className="w-16 h-16 bg-indigo-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-indigo-500/20">
                <span className="text-white font-black text-2xl">T</span>
            </div>
            <h1 className="text-3xl font-black mb-2">Xush kelibsiz!</h1>
            <p className="text-zinc-500 font-medium">TableBook AI platformasiga kiring</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 w-5 h-5" />
                <input
                    type="email"
                    required
                    placeholder="Email manzilingiz"
                    className="w-full bg-zinc-50 dark:bg-zinc-800/50 border-2 border-transparent focus:border-indigo-500 rounded-2xl py-4 pl-12 pr-6 outline-none transition-all font-medium"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </div>
            <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 w-5 h-5" />
                <input
                    type="password"
                    required
                    placeholder="Parolingiz"
                    className="w-full bg-zinc-50 dark:bg-zinc-800/50 border-2 border-transparent focus:border-indigo-500 rounded-2xl py-4 pl-12 pr-6 outline-none transition-all font-medium"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </div>

            <button type="submit" className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-3 active:scale-95 transition-all">
                <LogIn className="w-5 h-5" />
                Kirish
            </button>
        </form>

        <div className="mt-8 relative">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-zinc-100 dark:border-zinc-800"></div></div>
            <div className="relative flex justify-center text-xs uppercase"><span className="bg-white dark:bg-zinc-900 px-4 text-zinc-400 font-black tracking-widest">Yoki</span></div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-3 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 py-3 rounded-2xl font-bold text-sm hover:bg-zinc-50 transition-colors">
                <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" />
                Google
            </button>
            <button className="flex items-center justify-center gap-3 bg-zinc-900 text-white py-3 rounded-2xl font-bold text-sm hover:bg-zinc-800 transition-colors">
                <Globe className="w-5 h-5" />
                Github
            </button>
        </div>

        <p className="mt-8 text-center text-sm text-zinc-500">
            Akkountingiz yo'qmi? <Link href="/register" className="text-indigo-600 font-bold">Ro'yxatdan o'ting</Link>
        </p>
      </motion.div>
    </main>
  );
}
