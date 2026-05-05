"use client";

import { useEffect, useState } from 'react';
import RestaurantCard from '@/components/restaurant/RestaurantCard';
import { restaurantService } from '@/services/restaurantService';
import { Restaurant } from '@/types';
import { Search, MapPin, SlidersHorizontal, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const uzbRestaurants: Restaurant[] = [
    {
        id: 'tashkent-1',
        name: "Rayhon Milliy Taomlar",
        description: "Toshkentdagi eng mashhur milliy taomlar restorani. Mazali palov va shashliklar.",
        image: "https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&q=80&w=800",
        gallery: [],
        cuisine: "O'zbek Milliy",
        rating: 4.8,
        priceLevel: 2,
        address: "Toshkent shahri, Lutfiy ko'chasi",
        location: { lat: 41.2995, lng: 69.2401 },
        openNow: true,
        email: "info@rayhon.uz",
        phone: "+998 71 200 00 00"
    },
    {
        id: 'tashkent-2',
        name: "Plov Center (Osh Markazi)",
        description: "Markaziy Osiyodagi eng yirik osh markazi. Haqiqiy Toshkent oshi.",
        image: "https://images.unsplash.com/photo-1512058560366-cd2429555614?auto=format&fit=crop&q=80&w=800",
        gallery: [],
        cuisine: "O'zbek Milliy",
        rating: 4.9,
        priceLevel: 1,
        address: "Toshkent shahri, Ergashev ko'chasi",
        location: { lat: 41.3364, lng: 69.2827 },
        openNow: true,
        email: "osh@markaz.uz",
        phone: "+998 71 150 00 00"
    },
    {
        id: 'tashkent-3',
        name: "Simbad Restaurant",
        description: "Sharqona va Yevropa taomlari uyg'unligi. Chiroyli atmosfera va jonli musiqa.",
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800",
        gallery: [],
        cuisine: "Yevropa / Sharq",
        rating: 4.7,
        priceLevel: 3,
        address: "Toshkent shahri, Navoiy ko'chasi",
        location: { lat: 41.3111, lng: 69.2797 },
        openNow: true,
        email: "simbad@rest.uz",
        phone: "+998 90 123 45 67"
    }
  ];

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const data = await restaurantService.getAllRestaurants();
        if (data.length === 0) {
          setRestaurants(uzbRestaurants);
        } else {
          setRestaurants(data);
        }
      } catch (err) {
        console.error(err);
        setRestaurants(uzbRestaurants);
      } finally {
        setLoading(false);
      }
    };
    fetchRestaurants();
  }, []);

  return (
    <main className="min-h-screen">
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-indigo-500/10 blur-[120px] rounded-full -z-10" />
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-sm font-bold mb-6 border border-indigo-100 dark:border-indigo-500/20">
              <Sparkles className="w-4 h-4" />
              AI-Yordamida Tanlash
            </span>
            <h1 className="text-5xl md:text-7xl font-black text-zinc-900 dark:text-white mb-8 tracking-tight">
              O'zbekistondagi <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400">Eng Yaxshi Restoranlar</span>
            </h1>
            <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto mb-12 font-medium">
              Mazali taomlar kashf qiling, darhol stol band qiling va AI tavsiyalari bilan tanlovingizni osonlashtiring.
            </p>
          </motion.div>

          {/* Search Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="max-w-3xl mx-auto relative"
          >
            <div className="bg-white dark:bg-zinc-900 p-2 rounded-[2.5rem] shadow-2xl shadow-indigo-500/10 border border-zinc-100 dark:border-zinc-800 flex flex-col md:flex-row gap-2">
              <div className="flex-1 flex items-center px-6 py-3 gap-3">
                <Search className="w-5 h-5 text-zinc-400" />
                <input
                  type="text"
                  placeholder="Lavash, Osh yoki Restoran nomi..."
                  className="bg-transparent border-none outline-none w-full text-zinc-900 dark:text-white font-medium"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="hidden md:flex items-center px-6 py-3 gap-3 border-l border-zinc-100 dark:border-zinc-800">
                <MapPin className="w-5 h-5 text-zinc-400" />
                <span className="text-zinc-600 dark:text-zinc-400 font-medium whitespace-nowrap">Toshkent, O'zbekiston</span>
              </div>
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-full font-bold transition-all shadow-lg shadow-indigo-500/25 active:scale-95">
                Qidirish
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Discovery Section */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-2">Mashhur Restoranlar</h2>
            <p className="text-zinc-500 dark:text-zinc-400 font-medium">Siz uchun tanlangan eng sara manzillar</p>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 font-bold text-sm hover:border-indigo-500 transition-colors">
            <SlidersHorizontal className="w-4 h-4" />
            Saralash
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-96 bg-zinc-200 dark:bg-zinc-900 animate-pulse rounded-[2rem]" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {restaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
