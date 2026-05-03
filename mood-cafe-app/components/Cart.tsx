'use client';

import { useCartStore } from '@/store/cartStore';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import Image from 'next/image';

export default function Cart() {
  const { items, isOpen, setIsOpen, removeItem, updateQuantity } = useCartStore();

  const total = items.reduce((sum, item) => sum + item.price_tjs * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
          />

          {/* Cart Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-bg-light shadow-2xl z-50 flex flex-col"
          >
            <div className="p-6 bg-bg-dark text-bg-light flex justify-between items-center">
              <h2 className="font-serif text-2xl flex items-center">
                <ShoppingBag className="mr-2" /> Your Order
              </h2>
              <button onClick={() => setIsOpen(false)} className="hover:text-gold transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-500 space-y-4">
                  <ShoppingBag className="w-16 h-16 opacity-20" />
                  <p>Your cart is empty</p>
                  <button 
                    onClick={() => setIsOpen(false)}
                    className="px-6 py-2 bg-primary text-white rounded-full text-sm hover:bg-primary/90 transition-colors"
                  >
                    Browse Menu
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4 bg-white p-4 rounded-2xl shadow-sm">
                      <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                        <Image
                          src={item.image || 'https://picsum.photos/seed/coffee/100/100'}
                          alt={item.name_en}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="font-bold text-bg-dark">{item.name_ru}</h4>
                          <p className="text-sm text-gray-500">{item.price_tjs} TJS</p>
                        </div>
                        <div className="flex justify-between items-center mt-2">
                          <div className="flex items-center space-x-3 bg-bg-light rounded-full px-2 py-1">
                            <button 
                              onClick={() => item.quantity > 1 ? updateQuantity(item.id, item.quantity - 1) : removeItem(item.id)}
                              className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-white transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-white transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <button 
                            onClick={() => removeItem(item.id)}
                            className="text-xs text-red-500 hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 bg-white border-t border-gray-100">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-gray-500">Total</span>
                  <span className="font-serif text-2xl font-bold text-bg-dark">{total} TJS</span>
                </div>
                <button className="w-full py-4 bg-primary text-white rounded-xl font-bold tracking-wide hover:bg-primary/90 transition-colors shadow-lg shadow-primary/30">
                  Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
