"use client";

import { useEffect, useState } from 'react';
import RestaurantCard from '@/components/restaurant/RestaurantCard';
import { restaurantService } from '@/services/restaurantService';
import { Restaurant } from '@/types';
import { Search, SlidersHorizontal, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Explore() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [filtered, setFiltered] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("Barchasi");

  const categories = ["Barchasi", "O'zbek Milliy", "Yevropa", "Fast Food", "Kofexona", "Sharqona"];

  const uzbMockData: Restaurant[] = [
    { id: '1', name: "Rayhon Milliy Taomlar", cuisine: "O'zbek Milliy", rating: 4.8, priceLevel: 2, image: "https://images.unsplash.com/photo-1541544741938-0af808871cc0", openNow: true, address: "Toshkent", location: {lat: 0, lng: 0}, email: "", phone: "", description: "", gallery: [] },
    { id: '2', name: "O'rta Osiyo Palov Markazi", cuisine: "O'zbek Milliy", rating: 4.9, priceLevel: 1, image: "https://images.unsplash.com/photo-1512058560366-cd2429555614", openNow: true, address: "Toshkent", location: {lat: 0, lng: 0}, email: "", phone: "", description: "", gallery: [] },
    { id: '3', name: "April Verdant", cuisine: "Yevropa", rating: 4.7, priceLevel: 4, image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b", openNow: true, address: "Toshkent", location: {lat: 0, lng: 0}, email: "", phone: "", description: "", gallery: [] },
    { id: '4', name: "EVOS", cuisine: "Fast Food", rating: 4.5, priceLevel: 1, image: "https://images.unsplash.com/photo-1561758033-d89a9ad46330", openNow: true, address: "Toshkent", location: {lat: 0, lng: 0}, email: "", phone: "", description: "", gallery: [] },
    { id: '5', name: "Les Ailes", cuisine: "Fast Food", rating: 4.6, priceLevel: 1, image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec", openNow: true, address: "Toshkent", location: {lat: 0, lng: 0}, email: "", phone: "", description: "", gallery: [] },
    { id: '6', name: "Bon! Cafe", cuisine: "Kofexona", rating: 4.7, priceLevel: 2, image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24", openNow: true, address: "Toshkent", location: {lat: 0, lng: 0}, email: "", phone: "", description: "", gallery: [] },
    { id: '7', name: "Socials Cafe", cuisine: "Kofexona", rating: 4.8, priceLevel: 3, image: "https://images.unsplash.com/photo-1559925393-8be0ec41b44d", openNow: true, address: "Toshkent", location: {lat: 0, lng: 0}, email: "", phone: "", description: "", gallery: [] },
    { id: '8', name: "Steam Bar", cuisine: "Bar", rating: 4.7, priceLevel: 4, image: "https://images.unsplash.com/photo-1550966842-2d93e25b18fe", openNow: true, address: "Toshkent", location: {lat: 0, lng: 0}, email: "", phone: "", description: "", gallery: [] }
  ];

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const data = await restaurantService.getAllRestaurants();
        const finalData = data.length > 0 ? data : uzbMockData;
        setRestaurants(finalData);
        setFiltered(finalData);
      } catch (err) {
        console.error(err);
        setRestaurants(uzbMockData);
        setFiltered(uzbMockData);
      } finally {
        setLoading(false);
      }
    };
    fetchRestaurants();
  }, []);

  useEffect(() => {
    let result = restaurants;
    if (activeCategory !== "Barchasi") {
      result = result.filter(r => r.cuisine.toLowerCase().includes(activeCategory.toLowerCase()));
    }
    if (searchTerm) {
      result = result.filter(r => r.name.toLowerCase().includes(searchTerm.toLowerCase()));
    }
    setFiltered(result);
  }, [searchTerm, activeCategory, restaurants]);

  return (
    <main className="min-h-screen">
      <div className="max-w-7xl mx-auto pt-32 px-4 pb-20">
        <header className="mb-12">
            <h1 className="text-4xl font-black mb-4">Restoranlarni kashf qiling</h1>
            <p className="text-zinc-500 font-medium">O'zbekistondagi eng yaxshi kafe va restoranlar</p>
        </header>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-6 mb-12">
            <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 w-5 h-5" />
                <input 
                    type="text" 
                    placeholder="Qidirsh..."
                    className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl py-4 pl-12 pr-6 outline-none focus:border-indigo-500 transition-all font-medium"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-6 py-4 rounded-2xl font-bold text-sm whitespace-nowrap transition-all ${
                            activeCategory === cat 
                            ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' 
                            : 'bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:border-indigo-500'
                        }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>
        </div>

        {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map(n => (
                    <div key={n} className="h-96 bg-zinc-100 dark:bg-zinc-900 rounded-[2rem] animate-pulse" />
                ))}
            </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-white">
                {filtered.map((res) => (
                    <RestaurantCard key={res.id} restaurant={res} />
                ))}
                {filtered.length === 0 && (
                    <div className="col-span-full py-20 text-center">
                        <p className="text-zinc-500 text-lg">Hech narsa topilmadi...</p>
                    </div>
                )}
            </div>
        )}
      </div>
    </main>
  );
}
