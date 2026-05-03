'use client';

import { motion, useScroll, useTransform, useSpring, useMotionTemplate } from 'motion/react';

export default function Hero() {
  const { scrollY } = useScroll();
  const yText = useTransform(scrollY, [0, 1000], [0, 300]);

  const mouseX = useSpring(50, { stiffness: 40, damping: 20 });
  const mouseY = useSpring(50, { stiffness: 40, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const { clientX, clientY, currentTarget } = e;
    const { width, height } = currentTarget.getBoundingClientRect();
    mouseX.set((clientX / width) * 100);
    mouseY.set((clientY / height) * 100);
  };

  const overlayBackground = useMotionTemplate`radial-gradient(circle at ${mouseX}% ${mouseY}%, rgba(140, 85, 67, 0.5) 0%, rgba(74, 54, 46, 0) 60%)`;

  const rotateXHeading = useTransform(mouseY, [0, 100], [8, -8]);
  const rotateYHeading = useTransform(mouseX, [0, 100], [-8, 8]);
  
  const rotateXText = useTransform(mouseY, [0, 100], [4, -4]);
  const rotateYText = useTransform(mouseX, [0, 100], [-4, 4]);

  return (
    <section 
      onMouseMove={handleMouseMove}
      className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden animate-gradient-x"
      style={{
        backgroundImage: 'linear-gradient(-45deg, #4A362E, #8C5543, #33221A, #63524A)'
      }}
    >
      {/* Interactive Mouse Overlay */}
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ background: overlayBackground }}
      />

      {/* Noise texture for premium feel */}
      <div className="absolute inset-0 z-0 opacity-[0.15] mix-blend-overlay pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>

      <motion.div 
        style={{ y: yText, perspective: 1000 }}
        className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20"
      >
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ rotateX: rotateXHeading, rotateY: rotateYHeading }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl text-bg-light mb-6 drop-shadow-lg"
        >
          Crafting Your <br/><span className="text-bg-light italic opacity-90">Perfect Mood</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ rotateX: rotateXText, rotateY: rotateYText }}
          className="text-lg md:text-xl text-bg-light/90 mb-10 max-w-2xl mx-auto font-light drop-shadow-md"
        >
          Specialty coffee, exquisite pastries, and a warm atmosphere in the heart of Dushanbe.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a href="#menu" className="px-8 py-4 bg-bg-light text-primary rounded-full font-bold tracking-wide hover:bg-white transition-colors shadow-xl">
            Explore Menu
          </a>
          <a href="#booking" className="px-8 py-4 bg-transparent border-2 border-bg-light text-bg-light rounded-full font-bold tracking-wide hover:bg-bg-light hover:text-primary transition-colors shadow-lg">
            Book a Table
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
