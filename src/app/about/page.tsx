"use client";

import { useEffect, useState } from 'react';
import { restaurantService } from '@/services/restaurantService';
import { Restaurant } from '@/types';
import { Sparkles, MapPin, Clock, Phone, Mail, MessageCircle, MessageSquare, Heart, ShieldCheck, Map } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function AboutPage() {
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const rData = await restaurantService.getMainRestaurant();
        if (rData) setRestaurant(rData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="min-h-screen flex items-center justify-center font-bold text-2xl">Yuklanmoqda...</div>;
  if (!restaurant) return <div className="min-h-screen flex items-center justify-center font-bold text-2xl">Restoran topilmadi</div>;

  return (
    <main className="min-h-screen pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Story Section */}
        <div className="flex flex-col lg:flex-row gap-20 items-center mb-32">
            <div className="flex-1 space-y-10">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                >
                    <span className="text-indigo-600 font-black uppercase tracking-[0.3em] text-sm mb-4 block">Bizning Tariximiz</span>
                    <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight">Bizning <span className="text-indigo-600 italic">an'analarimiz</span></h1>
                    <p className="text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium">
                        {restaurant.description}
                    </p>
                    <p className="text-lg text-zinc-500 dark:text-zinc-500 leading-relaxed">
                        Ko'p yillar davomida biz o'zbek milliy taomlarining haqiqiy ta'mini saqlab qolish va ularni zamonaviy xizmat ko'rsatish bilan birlashtirish ustida ishladik. Biz har bir mijozni o'z uyimizdagi aziz mehmondek kutib olamiz.
                    </p>
                </motion.div>
                
                <div className="grid grid-cols-3 gap-6">
                    <div className="text-center">
                        <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-500/20">
                            <Heart className="w-8 h-8 text-white" />
                        </div>
                        <h4 className="font-bold text-zinc-900 dark:text-white">Mehr bilan</h4>
                        <p className="text-xs text-zinc-500 mt-1">Har bir taomda</p>
                    </div>
                    <div className="text-center">
                        <div className="w-16 h-16 bg-zinc-900 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-zinc-800">
                            <ShieldCheck className="w-8 h-8 text-white" />
                        </div>
                        <h4 className="font-bold text-zinc-900 dark:text-white">Sifat kafolati</h4>
                        <p className="text-xs text-zinc-500 mt-1">Eng sara mahsulotlar</p>
                    </div>
                    <div className="text-center">
                        <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                            <Sparkles className="w-8 h-8 text-indigo-600" />
                        </div>
                        <h4 className="font-bold text-zinc-900 dark:text-white">Noyob ta'm</h4>
                        <p className="text-xs text-zinc-500 mt-1">Maxsus retseptlar</p>
                    </div>
                </div>
            </div>
            
            <div className="flex-1 relative">
                <div className="grid grid-cols-2 gap-4">
                    <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="pt-10">
                        <div className="relative h-96 rounded-[3rem] overflow-hidden shadow-2xl">
                            <Image src={restaurant.gallery[0]} alt="Biz haqimizda" fill unoptimized className="object-cover" />
                        </div>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}>
                        <div className="relative h-96 rounded-[3rem] overflow-hidden shadow-2xl">
                            <Image src={restaurant.gallery[1]} alt="Biz haqimizda" fill unoptimized className="object-cover" />
                        </div>
                    </motion.div>
                </div>
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-zinc-950 rounded-[2rem] p-8 flex items-center justify-center text-white text-center flex-col -rotate-12">
                   <p className="text-3xl font-black">20+</p>
                   <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Yillik tajriba</p>
                </div>
            </div>
        </div>

        {/* Info & Map Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-32">
            <div className="bg-zinc-50 dark:bg-zinc-900 p-12 rounded-[4rem] space-y-12">
                <h3 className="text-3xl font-black">Bog'lanish uchun</h3>
                
                <div className="space-y-8">
                    <div className="flex items-center gap-6">
                        <div className="w-12 h-12 bg-white dark:bg-zinc-800 rounded-2xl flex items-center justify-center shadow-sm">
                            <MapPin className="w-6 h-6 text-indigo-600" />
                        </div>
                        <div>
                            <p className="text-xs font-black uppercase text-zinc-500 tracking-widest mb-1">Manzil</p>
                            <p className="text-lg font-bold">{restaurant.address}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="w-12 h-12 bg-white dark:bg-zinc-800 rounded-2xl flex items-center justify-center shadow-sm">
                            <Phone className="w-6 h-6 text-indigo-600" />
                        </div>
                        <div>
                            <p className="text-xs font-black uppercase text-zinc-500 tracking-widest mb-1">Telefon</p>
                            <p className="text-lg font-bold">{restaurant.phone}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="w-12 h-12 bg-white dark:bg-zinc-800 rounded-2xl flex items-center justify-center shadow-sm">
                            <Clock className="w-6 h-6 text-indigo-600" />
                        </div>
                        <div>
                            <p className="text-xs font-black uppercase text-zinc-500 tracking-widest mb-1">Ish tartibi</p>
                            <p className="text-lg font-bold">Har kuni: 09:00 - 23:00</p>
                        </div>
                    </div>
                </div>

                <div className="flex gap-4 pt-6">
                   <button className="p-4 rounded-2xl bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white hover:text-indigo-600 transition-colors shadow-sm">
                      <MessageCircle className="w-6 h-6" />
                   </button>
                   <button className="p-4 rounded-2xl bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white hover:text-indigo-600 transition-colors shadow-sm">
                      <MessageSquare className="w-6 h-6" />
                   </button>
                   <button className="p-4 rounded-2xl bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white hover:text-indigo-600 transition-colors shadow-sm">
                      <Mail className="w-6 h-6" />
                   </button>
                </div>
            </div>

            <div className="relative rounded-[4rem] overflow-hidden bg-zinc-200 dark:bg-zinc-800 min-h-[400px]">
                {/* Placeholder for Map */}
                <div className="absolute inset-0 flex items-center justify-center flex-col text-zinc-500 gap-4">
                   <Map className="w-12 h-12" />
                   <p className="font-bold">Google Maps interaktiv xaritasi</p>
                   <button className="px-6 py-3 bg-zinc-950 text-white rounded-xl font-bold text-sm">Xaritada ko'rish</button>
                </div>
            </div>
        </div>
      </div>
    </main>
  );
}
