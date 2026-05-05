"use client";

import { useStore } from '@/store/useStore';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, Wallet } from 'lucide-react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart } = useStore();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <main className="min-h-screen">
      <div className="max-w-5xl mx-auto pt-32 px-4 pb-20">
        <header className="mb-12 flex justify-between items-end">
            <div>
                <h1 className="text-4xl font-black mb-4">Savat</h1>
                <p className="text-zinc-500">Siz tanlagan mazali taomlar ro'yxati</p>
            </div>
            {cart.length > 0 && (
                <button onClick={clearCart} className="text-red-500 font-bold text-sm flex items-center gap-2 hover:bg-red-50 px-4 py-2 rounded-xl transition-colors">
                    <Trash2 className="w-4 h-4" />
                    Savatni bo'shatish
                </button>
            )}
        </header>

        <div className="flex flex-col lg:flex-row gap-12">
            <div className="flex-1 space-y-4">
                <AnimatePresence mode='popLayout'>
                    {cart.map((item) => (
                        <motion.div
                            layout
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            key={item.id}
                            className="bg-white dark:bg-zinc-900 p-6 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 flex items-center gap-6 shadow-sm"
                        >
                            <div className="w-24 h-24 rounded-3xl overflow-hidden flex-shrink-0">
                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-xl font-bold mb-1">{item.name}</h3>
                                <p className="text-indigo-600 font-black">{item.price.toLocaleString()} so'm</p>
                            </div>
                            <div className="flex items-center gap-4 bg-zinc-50 dark:bg-zinc-800 p-2 rounded-2xl">
                                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-2 hover:bg-white dark:hover:bg-zinc-700 rounded-xl transition-colors">
                                    <Minus className="w-4 h-4" />
                                </button>
                                <span className="font-bold w-4 text-center">{item.quantity}</span>
                                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-2 hover:bg-white dark:hover:bg-zinc-700 rounded-xl transition-colors">
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>
                            <button onClick={() => removeFromCart(item.id)} className="p-4 text-zinc-300 hover:text-red-500 transition-colors">
                                <Trash2 className="w-5 h-5" />
                            </button>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {cart.length === 0 && (
                    <div className="py-20 text-center bg-zinc-50 dark:bg-zinc-900/50 rounded-[3rem] border-2 border-dashed border-zinc-200 dark:border-zinc-800">
                        <div className="w-20 h-20 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-6">
                            <ShoppingBag className="w-10 h-10 text-zinc-300" />
                        </div>
                        <h2 className="text-2xl font-bold mb-2">Savatingiz bo'sh</h2>
                        <p className="text-zinc-500 mb-8">Hali hech narsa tanlamadingiz. Mazali taomlar kashf qilishni boshlang!</p>
                        <Link href="/" className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold shadow-lg hover:shadow-indigo-500/20 transition-all">
                            Restoranlarga qaytish
                        </Link>
                    </div>
                )}
            </div>

            {cart.length > 0 && (
                <div className="w-full lg:w-96">
                    <div className="bg-white dark:bg-zinc-900 p-8 rounded-[3rem] border border-zinc-200 dark:border-zinc-800 shadow-xl sticky top-32">
                        <h3 className="text-xl font-bold mb-6">Buyurtma yakuni</h3>
                        <div className="space-y-4 mb-8">
                            <div className="flex justify-between text-zinc-500 font-medium">
                                <span>Subtotal</span>
                                <span>{total.toLocaleString()} so'm</span>
                            </div>
                            <div className="flex justify-between text-zinc-500 font-medium">
                                <span>Yetkazib berish</span>
                                <span className="text-emerald-500 font-bold">Tekin</span>
                            </div>
                            <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex justify-between items-end">
                                <span className="text-lg font-bold">Jami:</span>
                                <span className="text-3xl font-black text-indigo-600">{total.toLocaleString()} so'm</span>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <button className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-3 active:scale-95 transition-all">
                                <Wallet className="w-5 h-5" />
                                To'lov qilish
                                <ArrowRight className="w-5 h-5" />
                            </button>
                            <p className="text-[10px] text-zinc-400 text-center uppercase font-black tracking-widest">Xavfsiz to'lov va kafolatlangan yetkazib berish</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
      </div>
    </main>
  );
}
