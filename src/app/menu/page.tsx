"use client";

import { useEffect, useState } from 'react';
import { restaurantService } from '@/services/restaurantService';
import { Restaurant, MenuItem } from '@/types';
import { Plus, Sparkles, Filter, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useStore } from '@/store/useStore';

export default function MenuPage() {
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("Barchasi");
  const { addToCart } = useStore();

  const categories = ["Barchasi", "Asosiy", "Salat", "Ichimliklar", "Desert"];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const rData = await restaurantService.getMainRestaurant();
        if (rData) {
          setRestaurant(rData);
          const mData = await restaurantService.getMenuByRestaurantId(rData.id);
          setMenu(mData);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredMenu = activeCategory === "Barchasi" 
    ? menu 
    : menu.filter(item => item.category === activeCategory);

  if (loading) return <div className="min-h-screen flex items-center justify-center font-bold text-2xl">Yuklanmoqda...</div>;

  return (
    <main className="min-h-screen pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16 text-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter">Taomlar <span className="text-indigo-600">Menyusi</span></h1>
                <p className="text-zinc-500 max-w-2xl mx-auto text-lg font-medium">
                    Siz uchun eng sara va mazali taomlar to'plami. Har bir taom bizning oshpazlarimiz tomonidan mahorat bilan tayyorlangan.
                </p>
            </motion.div>
        </header>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
            {categories.map((cat) => (
                <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-8 py-3.5 rounded-2xl font-bold transition-all ${
                        activeCategory === cat 
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30 scale-105' 
                        : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800'
                    }`}
                >
                    {cat}
                </button>
            ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredMenu.map((item, index) => (
                <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white dark:bg-zinc-900 p-5 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 shadow-sm hover:shadow-2xl transition-all group"
                >
                    <div className="relative h-60 w-full rounded-[2rem] overflow-hidden mb-6">
                        <Image src={item.image} alt={item.name} fill unoptimized className="object-cover group-hover:scale-110 transition-transform duration-500" />
                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-4 py-2 rounded-2xl font-black text-indigo-600 shadow-lg">
                            {item.price.toLocaleString()} s.
                        </div>
                    </div>
                    <div className="px-2">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-[10px] uppercase font-black tracking-widest text-indigo-500 bg-indigo-50 dark:bg-indigo-500/10 px-3 py-1 rounded-full">
                                {item.category}
                            </span>
                        </div>
                        <h4 className="text-xl font-bold mb-2">{item.name}</h4>
                        <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-6 line-clamp-2">{item.description}</p>
                        <button 
                            onClick={() => addToCart({...item, quantity: 1})}
                            className="w-full py-4 rounded-2xl bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 font-black hover:bg-indigo-600 hover:text-white transition-all flex items-center justify-center gap-2"
                        >
                            <Plus className="w-5 h-5" />
                            Savatga qo'shish
                        </button>
                    </div>
                </motion.div>
            ))}
        </div>

        {filteredMenu.length === 0 && (
            <div className="py-20 text-center">
                <p className="text-zinc-500 text-xl font-medium">Hozircha bu turkumda taomlar yo'q.</p>
            </div>
        )}
      </div>
    </main>
  );
}
