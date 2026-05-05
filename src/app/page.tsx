"use client";

import { useEffect, useState } from 'react';
import { restaurantService } from '@/services/restaurantService';
import { Restaurant, MenuItem } from '@/types';
import { Star, Clock, MapPin, Sparkles, Utensils, Calendar, ArrowRight, Phone, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useStore } from '@/store/useStore';

export default function Home() {
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [featuredMenu, setFeaturedMenu] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useStore();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const rData = await restaurantService.getMainRestaurant();
        if (rData) {
          setRestaurant(rData);
          const mData = await restaurantService.getMenuByRestaurantId(rData.id);
          setFeaturedMenu(mData.slice(0, 4));
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="min-h-screen flex items-center justify-center font-bold text-2xl">Yuklanmoqda...</div>;
  if (!restaurant) return <div className="min-h-screen flex items-center justify-center">Restoran topilmadi</div>;

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <Image
          src={restaurant.image}
          alt={restaurant.name}
          fill
          priority
          unoptimized
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-zinc-950" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center text-white">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <h1 className="text-7xl md:text-9xl font-black mb-8 tracking-tighter">
              {restaurant.name}
            </h1>
            <p className="text-2xl md:text-3xl text-zinc-300 max-w-3xl mx-auto mb-16 font-medium leading-relaxed italic font-serif">
              "{restaurant.description.slice(0, 120)}..."
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Link href="/menu" className="bg-indigo-600 hover:bg-indigo-700 text-white px-12 py-6 rounded-[2rem] font-black text-xl transition-all shadow-2xl shadow-indigo-500/40 active:scale-95 flex items-center gap-3">
                <Utensils className="w-6 h-6" />
                Menyuni ko'rish
              </Link>
              <Link href="/book" className="bg-white text-zinc-950 px-12 py-6 rounded-[2rem] font-black text-xl transition-all active:scale-95 flex items-center gap-3">
                <Calendar className="w-6 h-6" />
                Stol band qilish
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-0 right-0 px-4">
           <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-white/60 font-bold">
              <div className="flex items-center gap-3">
                 <MapPin className="w-5 h-5 text-indigo-400" />
                 <span>{restaurant.address}</span>
              </div>
              <div className="flex items-center gap-3">
                 <Clock className="w-5 h-5 text-indigo-400" />
                 <span>Har kuni: 09:00 - 23:00</span>
              </div>
              <div className="flex items-center gap-3">
                 <Phone className="w-5 h-5 text-indigo-400" />
                 <span>{restaurant.phone}</span>
              </div>
           </div>
        </div>
      </section>

      {/* Featured Menu Intro */}
      <section className="py-32 px-4">
        <div className="max-w-7xl mx-auto">
           <div className="flex justify-between items-end mb-20">
              <div>
                 <h2 className="text-5xl font-black mb-4">Eng sara <span className="text-indigo-600">taomlarimiz</span></h2>
                 <p className="text-zinc-500 text-xl font-medium">Mijozlarimizning sevimli tanlovlari</p>
              </div>
              <Link href="/menu" className="flex items-center gap-2 text-indigo-600 font-black group text-lg">
                 Barcha menyu
                 <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </Link>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredMenu.map((item) => (
                <div key={item.id} className="group cursor-pointer">
                  <div className="relative h-[28rem] rounded-[3rem] overflow-hidden mb-6 shadow-xl">
                    <Image src={item.image} alt={item.name} fill unoptimized className="object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <div className="absolute bottom-8 left-8 right-8 text-white">
                       <h4 className="text-2xl font-black mb-2">{item.name}</h4>
                       <p className="text-zinc-300 text-sm mb-4 line-clamp-2">{item.description}</p>
                       <div className="flex justify-between items-center">
                          <span className="text-xl font-black">{item.price.toLocaleString()} s.</span>
                          <button 
                            onClick={(e) => { e.preventDefault(); addToCart({...item, quantity: 1}); }}
                            className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-zinc-950 hover:bg-indigo-600 hover:text-white transition-colors"
                          >
                             <ArrowRight className="w-6 h-6" />
                          </button>
                       </div>
                    </div>
                  </div>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* About Link Card */}
      <section className="pb-32 px-4">
         <div className="max-w-7xl mx-auto">
            <Link href="/about" className="block relative h-[35rem] rounded-[4rem] overflow-hidden group">
               <Image src={restaurant.gallery[0]} alt="Haqida" fill unoptimized className="object-cover group-hover:scale-105 transition-transform duration-1000" />
               <div className="absolute inset-0 bg-indigo-900/40 group-hover:bg-indigo-900/30 transition-colors" />
               <div className="absolute inset-0 flex items-center justify-center text-center p-8">
                  <div className="max-w-2xl text-white">
                     <span className="text-sm font-black uppercase tracking-[0.5em] mb-8 block">Biz haqimizda</span>
                     <h2 className="text-6xl md:text-8xl font-black mb-12 tracking-tight">O'zbekona mehmondo'stlik <span className="text-indigo-300 italic">an'analari</span></h2>
                     <button className="bg-white text-zinc-950 px-12 py-5 rounded-2xl font-black text-lg">Batafsil o'qish</button>
                  </div>
               </div>
            </Link>
         </div>
      </section>
    </main>
  );
}
