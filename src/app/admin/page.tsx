"use client";

import { useState, useEffect } from 'react';
import { restaurantService } from '@/services/restaurantService';
import { Restaurant, Order, Booking } from '@/types';
import { LayoutDashboard, Utensils, Calendar, Settings, TrendingUp, DollarSign, Users, CheckCircle2, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalRevenue: 12450,
    totalOrders: 156,
    activeBookings: 12,
    rating: 4.8
  });

  const [recentOrders, setRecentOrders] = useState([
    { id: '1', customer: 'John Doe', total: 65, status: 'preparing', time: '10 mins ago' },
    { id: '2', customer: 'Alice Smith', total: 42, status: 'delivered', time: '45 mins ago' },
    { id: '3', customer: 'Bob Wilson', total: 110, status: 'cancelled', time: '1 hour ago' },
  ]);

  return (
    <main className="min-h-screen">
      
      <div className="max-w-7xl mx-auto pt-32 px-4 pb-20 flex flex-col md:flex-row gap-10">
        {/* Sidebar Nav */}
        <div className="w-full md:w-64 space-y-2">
            {[
                { name: 'Dashboard', icon: LayoutDashboard, active: true },
                { name: 'Menu Editor', icon: Utensils },
                { name: 'Bookings', icon: Calendar },
                { name: 'Analytics', icon: TrendingUp },
                { name: 'Settings', icon: Settings },
            ].map((item) => (
                <button
                    key={item.name}
                    className={`w-full flex items-center gap-3 px-6 py-4 rounded-2xl font-bold text-sm transition-all ${
                        item.active 
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' 
                        : 'text-zinc-500 hover:bg-white dark:hover:bg-zinc-900 dark:text-zinc-400'
                    }`}
                >
                    <item.icon className="w-5 h-5" />
                    {item.name}
                </button>
            ))}
        </div>

        {/* Console Content */}
        <div className="flex-1">
            <header className="mb-10">
                <h1 className="text-3xl font-black text-zinc-900 dark:text-white">Admin Console</h1>
                <p className="text-zinc-500">Manage your restaurant business and performance.</p>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {[
                    { label: 'Revenue', val: `$${stats.totalRevenue}`, icon: DollarSign, color: 'text-emerald-500', bg: 'bg-emerald-50' },
                    { label: 'Orders', val: stats.totalOrders, icon: Utensils, color: 'text-indigo-500', bg: 'bg-indigo-50' },
                    { label: 'Bookings', val: stats.activeBookings, icon: Calendar, color: 'text-violet-500', bg: 'bg-violet-50' },
                    { label: 'Rating', val: stats.rating, icon: TrendingUp, color: 'text-amber-500', bg: 'bg-amber-50' },
                ].map((s) => (
                    <div key={s.label} className="bg-white dark:bg-zinc-900 p-6 rounded-[2rem] border border-zinc-100 dark:border-zinc-800 shadow-sm">
                        <div className={`w-12 h-12 ${s.bg} dark:bg-opacity-10 rounded-2xl flex items-center justify-center mb-4`}>
                            <s.icon className={`w-6 h-6 ${s.color}`} />
                        </div>
                        <p className="text-zinc-400 text-xs font-black uppercase tracking-widest mb-1">{s.label}</p>
                        <h4 className="text-2xl font-black text-zinc-900 dark:text-white">{s.val}</h4>
                    </div>
                ))}
            </div>

            {/* Recent Orders */}
            <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 shadow-sm overflow-hidden">
                <div className="px-8 py-6 border-b border-zinc-50 dark:border-zinc-800 flex justify-between items-center">
                    <h3 className="text-lg font-bold">Recent Orders</h3>
                    <button className="text-sm font-bold text-indigo-600">View All</button>
                </div>
                <div className="divide-y divide-zinc-50 dark:divide-zinc-800">
                    {recentOrders.map((order) => (
                        <div key={order.id} className="px-8 py-6 flex items-center justify-between hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center font-bold text-zinc-500">
                                    {order.customer[0]}
                                </div>
                                <div>
                                    <p className="font-bold">{order.customer}</p>
                                    <p className="text-xs text-zinc-400">{order.time}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="font-bold mb-1">${order.total}</p>
                                <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                                    order.status === 'delivered' ? 'bg-emerald-100 text-emerald-600' : 
                                    order.status === 'preparing' ? 'bg-indigo-100 text-indigo-600' : 'bg-red-100 text-red-600'
                                }`}>
                                    {order.status}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </div>
    </main>
  );
}
