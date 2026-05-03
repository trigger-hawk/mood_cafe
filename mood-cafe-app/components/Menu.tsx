'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { useCartStore } from '@/store/cartStore';

const menuData = [
  {
    id: 'c1',
    name_ru: 'Капучино',
    name_en: 'Cappuccino',
    description_ru: 'Классический эспрессо с нежной молочной пенкой.',
    price_tjs: 25,
    category: 'coffee',
    is_featured: true,
    image: 'https://picsum.photos/seed/cappuccino/400/300'
  },
  {
    id: 'c2',
    name_ru: 'Флэт Уайт',
    name_en: 'Flat White',
    description_ru: 'Двойной эспрессо с тонким слоем взбитого молока.',
    price_tjs: 28,
    category: 'coffee',
    is_featured: false,
    image: 'https://picsum.photos/seed/flatwhite/400/300'
  },
  {
    id: 'p1',
    name_ru: 'Брауни Шоколадный',
    name_en: 'Chocolate Brownie',
    description_ru: 'Насыщенный шоколадный десерт с тающей серединкой.',
    price_tjs: 35,
    category: 'pastry',
    is_featured: true,
    image: 'https://picsum.photos/seed/brownie/400/300'
  },
  {
    id: 'p2',
    name_ru: 'Круассан Классический',
    name_en: 'Classic Croissant',
    description_ru: 'Свежеиспеченный хрустящий круассан на сливочном масле.',
    price_tjs: 20,
    category: 'pastry',
    is_featured: false,
    image: 'https://picsum.photos/seed/croissant/400/300'
  },
  {
    id: 'co1',
    name_ru: 'Айс Латте',
    name_en: 'Iced Latte',
    description_ru: 'Освежающий эспрессо с холодным молоком и льдом.',
    price_tjs: 30,
    category: 'cold',
    is_featured: false,
    image: 'https://picsum.photos/seed/icedlatte/400/300'
  },
  {
    id: 'co2',
    name_ru: 'Эспрессо Тоник',
    name_en: 'Espresso Tonic',
    description_ru: 'Бодрящий микс эспрессо и тоника со льдом.',
    price_tjs: 32,
    category: 'cold',
    is_featured: true,
    image: 'https://picsum.photos/seed/espressotonic/400/300'
  }
];

const categories = [
  { id: 'all', label: 'Все' },
  { id: 'coffee', label: 'Кофе' },
  { id: 'pastry', label: 'Выпечка' },
  { id: 'cold', label: 'Холодные напитки' },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('all');
  const addItem = useCartStore((state) => state.addItem);
  const setIsOpen = useCartStore((state) => state.setIsOpen);

  const filteredMenu = activeCategory === 'all' 
    ? menuData 
    : menuData.filter(item => item.category === activeCategory);

  const handleAddToCart = (item: any) => {
    addItem({
      id: item.id,
      name_ru: item.name_ru,
      name_en: item.name_en,
      price_tjs: item.price_tjs,
      image: item.image
    });
    setIsOpen(true);
  };

  return (
    <section id="menu" className="py-24 bg-bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-bg-dark mb-4">Our Menu</h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
          
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === cat.id
                    ? 'bg-bg-dark text-bg-light'
                    : 'bg-transparent border border-bg-dark/20 text-bg-dark hover:border-bg-dark'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredMenu.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow group"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name_en}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    referrerPolicy="no-referrer"
                  />
                  {item.is_featured && (
                    <div className="absolute top-4 right-4 bg-gold text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      Featured
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-serif text-xl font-bold text-bg-dark">{item.name_ru}</h3>
                      <p className="text-xs text-gray-500 uppercase tracking-wider">{item.name_en}</p>
                    </div>
                    <span className="text-lg font-bold text-primary">{item.price_tjs} TJS</span>
                  </div>
                  <p className="text-gray-600 text-sm mb-6 line-clamp-2">{item.description_ru}</p>
                  <button
                    onClick={() => handleAddToCart(item)}
                    className="w-full py-3 bg-bg-light border border-bg-dark text-bg-dark rounded-xl font-medium hover:bg-bg-dark hover:text-bg-light transition-colors"
                  >
                    Добавить
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
