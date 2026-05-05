"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Star, Clock, MapPin, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Restaurant } from '@/types';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

const RestaurantCard = ({ restaurant }: RestaurantCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group bg-white dark:bg-zinc-900 rounded-[2rem] overflow-hidden border border-zinc-100 dark:border-zinc-800 shadow-sm hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300"
    >
      <Link href={`/restaurant/${restaurant.id}`}>
        <div className="relative h-60 w-full overflow-hidden">
          <Image
            src={restaurant.image}
            alt={restaurant.name}
            fill
            unoptimized
            className="object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute top-4 left-4 flex gap-2">
            <span className="bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-sm">
              <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
              {restaurant.rating}
            </span>
            <span className="bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold shadow-sm">
              {"$".repeat(restaurant.priceLevel)}
            </span>
          </div>
          <div className="absolute bottom-4 right-4 text-white">
             <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider shadow-sm ${
               restaurant.openNow ? 'bg-emerald-500' : 'bg-red-500'
             }`}>
               {restaurant.openNow ? 'Ochiq' : 'Yopiq'}
             </span>
          </div>
        </div>

        <div className="p-6">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white line-clamp-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {restaurant.name}
              </h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium">
                {restaurant.cuisine}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 mt-4 text-zinc-500 dark:text-zinc-400 text-xs font-semibold">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              <span>{restaurant.distance || 0} km uzoqlikda</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              <span>20-30 daqiqa</span>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
            <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
              Batafsil
            </span>
            <div className="w-10 h-10 rounded-full bg-zinc-50 dark:bg-zinc-800 flex items-center justify-center group-hover:bg-indigo-600 dark:group-hover:bg-indigo-500 transition-colors duration-300">
              <ArrowRight className="w-5 h-5 text-zinc-400 group-hover:text-white transition-colors" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default RestaurantCard;
