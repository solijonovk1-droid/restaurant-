"use client";

import { useEffect, useState } from 'react';
import { useStore } from '@/store/useStore';
import { Calendar, Users, MapPin, Clock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Reservations() {
  const { user } = useStore();
  const [reservations, setReservations] = useState([
    {
        id: 'res-1',
        restaurantName: "Rayhon Milliy Taomlar",
        date: "2026-05-10",
        time: "19:00",
        guests: 4,
        status: "Tasdiqlangan",
        image: "https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&q=80&w=400"
    },
    {
        id: 'res-2',
        restaurantName: "Simbad",
        date: "2026-05-15",
        time: "20:30",
        guests: 2,
        status: "Kutilmoqda",
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=400"
    }
  ]);

  return (
    <main className="min-h-screen">
      <div className="max-w-4xl mx-auto pt-32 px-4 pb-20">
        <header className="mb-12">
            <h1 className="text-4xl font-black mb-4">Mening band qilganlarim</h1>
            <p className="text-zinc-500">Sizning restoranlarga qilgan buyurtmalaringiz va band qilingan stollaringiz</p>
        </header>

        <div className="space-y-6">
            {reservations.map((res) => (
                <motion.div
                    key={res.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 p-6 flex flex-col md:flex-row gap-6 shadow-sm hover:shadow-xl transition-all"
                >
                    <div className="relative w-full md:w-48 h-40 rounded-[2rem] overflow-hidden flex-shrink-0">
                        <img src={res.image} alt={res.restaurantName} className="w-full h-full object-cover" />
                    </div>

                    <div className="flex-1">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-2xl font-bold mb-1">{res.restaurantName}</h3>
                                <span className={`text-[10px] uppercase font-black tracking-widest px-3 py-1 rounded-full ${
                                    res.status === 'Tasdiqlangan' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
                                }`}>
                                    {res.status}
                                </span>
                            </div>
                            <CheckCircle2 className={`w-8 h-8 ${res.status === 'Tasdiqlangan' ? 'text-emerald-500' : 'text-zinc-200'}`} />
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="flex items-center gap-2 text-zinc-500 text-sm">
                                <Calendar className="w-4 h-4" />
                                <span>{res.date}</span>
                            </div>
                            <div className="flex items-center gap-2 text-zinc-500 text-sm">
                                <Clock className="w-4 h-4" />
                                <span>{res.time}</span>
                            </div>
                            <div className="flex items-center gap-2 text-zinc-500 text-sm">
                                <Users className="w-4 h-4" />
                                <span>{res.guests} kishi</span>
                            </div>
                        </div>

                        <div className="mt-6 flex gap-2">
                             <button className="px-6 py-3 bg-zinc-100 dark:bg-zinc-800 rounded-xl font-bold text-sm hover:bg-zinc-200 transition-colors">
                                Bekor qilish
                             </button>
                             <button className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold text-sm hover:bg-indigo-700 transition-colors">
                                Batafsil
                             </button>
                        </div>
                    </div>
                </motion.div>
            ))}

            {reservations.length === 0 && (
                <div className="py-20 text-center">
                    <p className="text-zinc-500">Sizda hali band qilingan jolar yo'q.</p>
                    <button className="mt-4 text-indigo-600 font-bold border-b-2 border-indigo-600">Restoran kashf qilish</button>
                </div>
            )}
        </div>
      </div>
    </main>
  );
}
