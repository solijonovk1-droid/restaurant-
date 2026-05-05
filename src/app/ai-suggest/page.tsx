"use client";

import { useState } from 'react';
import { aiService } from '@/services/aiService';
import { restaurantService } from '@/services/restaurantService';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, MessageCircle, Send, ArrowRight } from 'lucide-react';

export default function AIRecommender() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<string | null>(null);

  const handleSuggest = async () => {
    if (!prompt) return;
    setLoading(true);
    try {
      const restaurants = await restaurantService.getAllRestaurants();
      const context = restaurants.length > 0 ? restaurants : [
          { name: "Rayhon Milliy Taomlar", cuisine: "O'zbek Milliy", rating: 4.8 },
          { name: "Plov Center", cuisine: "O'zbek Milliy", rating: 4.9 },
          { name: "Simbad", cuisine: "Yevropa", rating: 4.7 }
      ];
      const result = await aiService.getRestaurantRecommendations(prompt + " (Tayanch til: O'zbek tili, joylashuv: O'zbekiston)", context);
      setRecommendation(result);
    } catch (err) {
      console.error(err);
      setRecommendation("Xatolik yuz berdi. Iltimos, keyinroq urinib ko'ring.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen">
      <div className="max-w-4xl mx-auto pt-32 px-4 pb-20">
        <header className="text-center mb-16">
            <div className="w-16 h-16 bg-indigo-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-indigo-500/20">
                <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-zinc-900 dark:text-white mb-4 tracking-tight">AI Dining Konsyerj</h1>
            <p className="text-zinc-500 dark:text-zinc-400 text-lg font-medium">Nima yeyishni xohlayotganingizni yozing, AI sizga eng yaxshi joyni topib beradi.</p>
        </header>

        <div className="bg-white dark:bg-zinc-900 p-8 rounded-[3rem] shadow-2xl border border-zinc-100 dark:border-zinc-800">
            <div className="relative mb-6">
                <textarea
                    rows={4}
                    className="w-full bg-zinc-50 dark:bg-zinc-800/50 p-6 rounded-3xl border-2 border-transparent focus:border-indigo-500 outline-none text-zinc-900 dark:text-white font-medium resize-none transition-all"
                    placeholder="Masalan: 'Toshkentda eng mazali somsa qayerda?' yoki 'Oilaviy o'tirish uchun tinch restoran...'"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                />
                <button
                    onClick={handleSuggest}
                    disabled={loading || !prompt}
                    className="absolute bottom-4 right-4 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white p-4 rounded-2xl shadow-lg transition-all active:scale-95"
                >
                    {loading ? (
                        <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                        <Send className="w-6 h-6" />
                    )}
                </button>
            </div>

            <div className="flex flex-wrap gap-2">
                {["Milliy taomlar", "Eng yaxshi osh", "Oilaviy", "Arzon va mazali"].map((tag) => (
                    <button
                        key={tag}
                        onClick={() => setPrompt(prev => prev + " " + tag)}
                        className="px-4 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-xs font-bold text-zinc-500 dark:text-zinc-400 hover:bg-indigo-500 hover:text-white transition-all"
                    >
                        + {tag}
                    </button>
                ))}
            </div>
        </div>

        <AnimatePresence>
            {recommendation && (
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-12 bg-indigo-600 p-8 rounded-[3rem] text-white shadow-2xl relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                        <MessageCircle className="w-32 h-32" />
                    </div>
                    <h3 className="text-2xl font-black mb-6 flex items-center gap-3">
                        <Sparkles className="w-6 h-6" />
                        AI Tavsiyalari
                    </h3>
                    <div className="prose prose-invert max-w-none whitespace-pre-wrap font-medium">
                        {recommendation}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
      </div>
    </main>
  );
}
