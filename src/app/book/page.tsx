"use client";

import { useEffect, useState } from 'react';
import { restaurantService } from '@/services/restaurantService';
import { Restaurant } from '@/types';
import { Calendar, Users, Clock, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

export default function BookPage() {
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    date: '2026-05-10',
    time: '19:00',
    guests: '2 kishi',
    name: '',
    phone: ''
  });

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

  const handleNext = () => setStep(step + 1);

  if (loading) return <div className="min-h-screen flex items-center justify-center font-bold text-2xl">Yuklanmoqda...</div>;
  if (!restaurant) return <div className="min-h-screen flex items-center justify-center font-bold text-2xl">Restoran topilmadi</div>;

  return (
    <main className="min-h-screen pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-20">
            {/* Left Side: Info */}
            <div className="flex-1 space-y-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <span className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-indigo-600/10 border border-indigo-500/20 text-indigo-600 text-sm font-black mb-8 uppercase tracking-widest">
                        <Sparkles className="w-4 h-4" />
                        Band Qilish
                    </span>
                    <h1 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter">Siz uchun <br /><span className="text-indigo-600 italic">eng yaxshi stol</span></h1>
                    <p className="text-xl text-zinc-500 font-medium max-w-lg leading-relaxed">
                        Kutib qolmaslik uchun oldindan stol buyurtma qiling. Biz sizning tashrifingizga eng yaxshi xizmat bilan tayyor bo'lamiz.
                    </p>
                </motion.div>

                <div className="p-8 bg-zinc-50 dark:bg-zinc-900 rounded-[3rem] border border-zinc-100 dark:border-zinc-800 space-y-6">
                    <div className="flex items-center gap-4">
                        <CheckCircle2 className="w-6 h-6 text-indigo-600" />
                        <span className="font-bold">Tezkor va bepul band qilish</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <CheckCircle2 className="w-6 h-6 text-indigo-600" />
                        <span className="font-bold">Tasdiqlash xabari telefonga keladi</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <CheckCircle2 className="w-6 h-6 text-indigo-600" />
                        <span className="font-bold">Maxsus joylarni tanlash imkoniyati</span>
                    </div>
                </div>

                <div className="relative h-60 rounded-[3rem] overflow-hidden">
                    <Image src={restaurant.image} alt={restaurant.name} fill unoptimized className="object-cover opacity-50 contrast-125" />
                    <div className="absolute inset-0 bg-indigo-600/10" />
                </div>
            </div>

            {/* Right Side: Form */}
            <div className="w-full lg:w-[500px]">
                <div className="bg-white dark:bg-zinc-900 p-8 md:p-12 rounded-[4rem] shadow-2xl border border-zinc-100 dark:border-zinc-800 sticky top-32">
                    <div className="flex gap-2 mb-12">
                        {[1, 2, 3].map((s) => (
                            <div key={s} className={`h-1.5 flex-1 rounded-full ${step >= s ? 'bg-indigo-600' : 'bg-zinc-100 dark:bg-zinc-800'}`} />
                        ))}
                    </div>

                    <AnimatePresence mode="wait">
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-8"
                            >
                                <h3 className="text-2xl font-black">Vaqtni tanlang</h3>
                                <div className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase font-black tracking-widest text-zinc-400">Tashrif sanasi</label>
                                        <div className="flex items-center justify-between p-5 bg-zinc-50 dark:bg-zinc-800 rounded-3xl border border-zinc-100 dark:border-zinc-700">
                                            <span className="font-bold">{formData.date}</span>
                                            <Calendar className="w-5 h-5 text-indigo-600" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase font-black tracking-widest text-zinc-400">Odamlar soni</label>
                                        <div className="flex items-center justify-between p-5 bg-zinc-50 dark:bg-zinc-800 rounded-3xl border border-zinc-100 dark:border-zinc-700">
                                            <span className="font-bold">{formData.guests}</span>
                                            <Users className="w-5 h-5 text-indigo-600" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-3 gap-3">
                                        {['18:00', '19:00', '20:00', '21:00', '22:00'].map(t => (
                                            <button 
                                                key={t}
                                                onClick={() => setFormData({...formData, time: t})}
                                                className={`py-4 rounded-2xl border-2 font-black text-sm transition-all ${
                                                    formData.time === t ? 'border-indigo-600 text-indigo-600 bg-indigo-50 dark:bg-indigo-500/10' : 'border-zinc-100 dark:border-zinc-800'
                                                }`}
                                            >
                                                {t}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <button onClick={handleNext} className="w-full py-5 rounded-3xl bg-indigo-600 text-white font-black text-lg shadow-xl shadow-indigo-500/20 hover:bg-indigo-700 transition-all flex items-center justify-center gap-3">
                                    Davom etish
                                    <ArrowRight className="w-6 h-6" />
                                </button>
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-8"
                            >
                                <h3 className="text-2xl font-black">Kontakt ma'lumotlari</h3>
                                <div className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase font-black tracking-widest text-zinc-400">Ism-familyangiz</label>
                                        <input 
                                            type="text" 
                                            placeholder="Masalan: Aziz Azizov"
                                            className="w-full p-5 bg-zinc-50 dark:bg-zinc-800 rounded-3xl border border-zinc-100 dark:border-zinc-700 font-bold focus:border-indigo-600 outline-none"
                                            value={formData.name}
                                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase font-black tracking-widest text-zinc-400">Telefon raqamingiz</label>
                                        <input 
                                            type="tel" 
                                            placeholder="+998"
                                            className="w-full p-5 bg-zinc-50 dark:bg-zinc-800 rounded-3xl border border-zinc-100 dark:border-zinc-700 font-bold focus:border-indigo-600 outline-none"
                                            value={formData.phone}
                                            onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                        />
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <button onClick={() => setStep(1)} className="flex-1 py-5 rounded-3xl bg-zinc-100 dark:bg-zinc-800 font-black">Orqaga</button>
                                    <button onClick={handleNext} className="flex-[2] py-5 rounded-3xl bg-indigo-600 text-white font-black text-lg shadow-xl shadow-indigo-500/20">Tasdiqlash</button>
                                </div>
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-center space-y-8 py-10"
                            >
                                <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-8">
                                    <CheckCircle2 className="w-12 h-12 text-emerald-600" />
                                </div>
                                <h3 className="text-3xl font-black">Muvaffaqiyatli!</h3>
                                <p className="text-zinc-500 font-medium">Sizning band qilgan joyingiz tasdiqlandi. Tez orada bizning operatorimiz siz bilan bog'lanadi.</p>
                                <div className="p-6 bg-zinc-50 dark:bg-zinc-800 rounded-3xl text-left space-y-3">
                                    <p className="flex justify-between font-bold"><span>Restoran:</span> <span className="text-indigo-600">{restaurant.name}</span></p>
                                    <p className="flex justify-between font-bold"><span>Sana:</span> <span>{formData.date}</span></p>
                                    <p className="flex justify-between font-bold"><span>Vaqt:</span> <span>{formData.time}</span></p>
                                    <p className="flex justify-between font-bold"><span>Odamlar:</span> <span>{formData.guests}</span></p>
                                </div>
                                <button onClick={() => window.location.href = '/'} className="w-full py-5 rounded-3xl bg-zinc-950 text-white font-black">Bosh sahifaga qaytish</button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
      </div>
    </main>
  );
}
