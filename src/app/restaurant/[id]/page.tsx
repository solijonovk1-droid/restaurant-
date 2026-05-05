"use client";

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { restaurantService } from '@/services/restaurantService';
import { Restaurant, MenuItem } from '@/types';
import Image from 'next/image';
import { Star, Clock, MapPin, Info, Utensils, Calendar, Users, ChevronRight, Plus, Phone, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import { useStore } from '@/store/useStore';

export default function RestaurantDetails() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useStore();

  useEffect(() => {
    const fetchData = async () => {
      if (typeof id !== 'string') return;
      try {
        const rData = await restaurantService.getRestaurantById(id);
        const mData = await restaurantService.getMenuByRestaurantId(id);
        
        if (!rData) {
            // Mock UZB data for specific IDs or fallback
            setRestaurant({
                id: id,
                name: "Rayhon Milliy Taomlar",
                description: "Rayhon Milliy Taomlar - bu Toshkent shahridagi eng mashhur va sevimli maskanlardan biri. Bu yerda siz haqiqiy o'zbek mehmondo'stligini his qilishingiz va milliy oshxonaning eng sara namunalaridan bahramand bo'lishingiz mumkin.",
                image: "https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&q=80&w=1200",
                gallery: [
                    "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800",
                    "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800"
                ],
                cuisine: "O'zbek Milliy",
                rating: 4.8,
                priceLevel: 2,
                address: "Toshkent shahri, Lutfiy ko'chasi, 24",
                location: { lat: 41.3, lng: 69.2 },
                openNow: true,
                email: "contact@rayhon.uz",
                phone: "+998 71 200 00 00"
            });
            setMenu([
                { id: '1', restaurantId: id, name: 'To\u02BBy Oshi', price: 35000, description: 'Go\u02BBsht, mayiz va no\u02BBhot bilan pishirilgan maxsus palov.', image: 'https://images.unsplash.com/photo-1512058560366-cd2429555614?auto=format&fit=crop&q=80&w=400', category: 'Asosiy' },
                { id: '2', restaurantId: id, name: 'Qiyma Shashlik', price: 15000, description: 'Yumshoq mol go\u02BBshtidan tayyorlangan shashlik.', image: 'https://images.unsplash.com/photo-1544124499-58912cbddaad?auto=format&fit=crop&q=80&w=400', category: 'Asosiy' },
                { id: '3', restaurantId: id, name: 'Achchiq-Chuchuk', price: 12000, description: 'Pomidor va bodringdan tayyorlangan klassik salat.', image: 'https://images.unsplash.com/photo-1592417817098-8fd3d9ebc4a5?auto=format&fit=crop&q=80&w=400', category: 'Salat' },
            ]);
        } else {
            setRestaurant(rData);
            setMenu(mData);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) return <div className="min-h-screen flex items-center justify-center font-bold text-2xl">Yuklanmoqda...</div>;
  if (!restaurant) return <div className="min-h-screen flex items-center justify-center">Restoran topilmadi</div>;

  return (
    <div className="min-h-screen">
      <section className="pt-20">
        <div className="relative h-[50vh] w-full overflow-hidden">
          <Image
            src={restaurant.image}
            alt={restaurant.name}
            fill
            unoptimized
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full max-w-7xl px-4 text-white">
             <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full bg-indigo-600 text-[10px] font-black uppercase tracking-widest">{restaurant.cuisine}</span>
                <span className="flex items-center gap-1 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold">
                    <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                    {restaurant.rating} (1,000+ sharhlar)
                </span>
             </div>
             <h1 className="text-5xl md:text-6xl font-black mb-4 tracking-tight">{restaurant.name}</h1>
             <div className="flex flex-wrap items-center gap-6 text-zinc-300 font-medium">
                <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>{restaurant.address}</span>
                </div>
                <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>22:00 gacha ochiq</span>
                </div>
             </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12 flex flex-col lg:flex-row gap-12">
        <div className="flex-1">
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-zinc-900 dark:text-white">Haqida</h2>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-lg">{restaurant.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-16">
             {restaurant.gallery.map((img, i) => (
                 <div key={i} className="relative h-60 rounded-3xl overflow-hidden shadow-lg">
                    <Image src={img} alt="Galereya" fill unoptimized className="object-cover hover:scale-105 transition-transform duration-500" />
                 </div>
             ))}
          </div>

          <div className="mb-16">
             <h2 className="text-2xl font-bold mb-6 text-zinc-900 dark:text-white flex items-center gap-3">
                <Utensils className="w-6 h-6 text-indigo-500" />
                Taomlar Menyusi
             </h2>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {menu.map((item) => (
                    <div key={item.id} className="bg-white dark:bg-zinc-900 p-4 rounded-3xl border border-zinc-100 dark:border-zinc-800 flex items-center gap-4 shadow-sm">
                        <div className="relative w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0">
                            <Image src={item.image} alt={item.name} fill unoptimized className="object-cover" />
                        </div>
                        <div className="flex-1">
                            <h4 className="font-bold">{item.name}</h4>
                            <p className="text-sm text-zinc-500 mb-2">{item.description}</p>
                            <div className="flex items-center justify-between">
                                <span className="text-indigo-600 font-black">{item.price.toLocaleString()} so'm</span>
                                <button onClick={() => addToCart({...item, quantity: 1})} className="p-2 rounded-full bg-zinc-50 dark:bg-zinc-800 hover:bg-indigo-600 hover:text-white transition-colors">
                                    <Plus className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
             </div>
          </div>
        </div>

        <div className="w-full lg:w-96 space-y-8">
            <div className="bg-white dark:bg-zinc-900 p-8 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 shadow-xl">
                <h3 className="text-xl font-bold mb-6">Stol band qilish</h3>
                <div className="space-y-4 mb-8">
                    <div className="bg-zinc-50 dark:bg-zinc-800/50 p-4 rounded-2xl flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Calendar className="w-5 h-5 text-indigo-500" />
                            <div>
                                <p className="text-[10px] uppercase font-black text-zinc-400">Sana</p>
                                <p className="font-bold">Bugun, 4 May</p>
                            </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-zinc-400" />
                    </div>
                    <div className="bg-zinc-50 dark:bg-zinc-800/50 p-4 rounded-2xl flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Users className="w-5 h-5 text-indigo-500" />
                            <div>
                                <p className="text-[10px] uppercase font-black text-zinc-400">Odamlar soni</p>
                                <p className="font-bold">2 kishi</p>
                            </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-zinc-400" />
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-2 mb-8">
                    {['18:00', '19:00', '20:00', '21:00'].map((t) => (
                        <button key={t} className="py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm font-bold hover:border-indigo-500">
                            {t}
                        </button>
                    ))}
                </div>

                <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-2xl font-bold shadow-lg transition-all active:scale-95">
                    Band qilish
                </button>
            </div>

            <div className="bg-zinc-900 p-8 rounded-[2.5rem] text-white">
                <h3 className="text-lg font-bold mb-4">Yetkazib berish</h3>
                <p className="text-zinc-400 text-sm mb-6">Yetkazib berish vaqti: 30-45 daqiqa</p>
                <div className="flex items-center gap-4 mb-4">
                  <Phone className="w-5 h-5 text-indigo-400" />
                  <span className="font-bold">{restaurant.phone}</span>
                </div>
                <button className="w-full bg-white text-zinc-950 py-4 rounded-2xl font-bold">
                    Buyurtma berish
                </button>
            </div>
        </div>
      </section>
    </div>
  );
}
