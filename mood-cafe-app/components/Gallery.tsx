'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'motion/react';

const images = [
  { id: 1, src: 'https://picsum.photos/seed/cafe1/600/800', alt: 'Cafe Interior', className: 'md:col-span-2 md:row-span-2' },
  { id: 2, src: 'https://picsum.photos/seed/cafe2/600/400', alt: 'Latte Art', className: 'md:col-span-1 md:row-span-1' },
  { id: 3, src: 'https://picsum.photos/seed/cafe3/600/400', alt: 'Pastries', className: 'md:col-span-1 md:row-span-1' },
  { id: 4, src: 'https://picsum.photos/seed/cafe4/600/400', alt: 'Coffee Beans', className: 'md:col-span-1 md:row-span-1' },
  { id: 5, src: 'https://picsum.photos/seed/cafe5/600/400', alt: 'Barista', className: 'md:col-span-1 md:row-span-1' },
];

function ParallaxImage({ image, index }: { image: typeof images[0], index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Vary the parallax speed based on index (max 18 to prevent edge clipping with 160% height)
  const speeds = [10, 18, 8, 15, 12];
  const speed = speeds[index % speeds.length];
  
  const y = useTransform(scrollYProgress, [0, 1], [`-${speed}%`, `${speed}%`]);

  return (
    <div 
      ref={ref}
      className={`relative rounded-2xl overflow-hidden group ${image.className || ''}`}
    >
      <motion.div 
        style={{ y }}
        className="absolute top-[-30%] left-0 w-full h-[160%]"
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          sizes="(max-width: 768px) 100vw, 50vw"
          referrerPolicy="no-referrer"
        />
      </motion.div>
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
    </div>
  );
}

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-bg-dark mb-4">Gallery</h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            A glimpse into our space, our craft, and the moments we share.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[250px] gap-4">
          {images.map((image, index) => (
            <ParallaxImage key={image.id} image={image} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
