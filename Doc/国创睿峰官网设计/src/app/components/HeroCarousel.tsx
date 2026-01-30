import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '@/app/components/Button';
import { ChevronLeft, ChevronRight, ArrowRight, Play } from 'lucide-react';

interface HeroSlide {
  badge: string;
  title: string;
  description: string;
  primaryButton: {
    text: string;
    onClick: () => void;
  };
  secondaryButton?: {
    text: string;
    onClick: () => void;
  };
  bgGradient: string;
}

interface HeroCarouselProps {
  slides: HeroSlide[];
  autoPlayInterval?: number;
}

export function HeroCarousel({ slides, autoPlayInterval = 5000 }: HeroCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  useEffect(() => {
    if (!isAutoPlay) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [isAutoPlay, slides.length, autoPlayInterval]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlay(false);
    setTimeout(() => setIsAutoPlay(true), 10000);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
    setIsAutoPlay(false);
    setTimeout(() => setIsAutoPlay(true), 10000);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
    setIsAutoPlay(false);
    setTimeout(() => setIsAutoPlay(true), 10000);
  };

  const currentSlide = slides[currentIndex];

  return (
    <section className="relative min-h-[calc(100vh-80px)] flex items-center overflow-hidden bg-white">
      {/* Animated Background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className={`absolute inset-0 ${currentSlide.bgGradient}`}
        />
      </AnimatePresence>

      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Animated Blobs */}
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full bg-purple-100/50 blur-3xl"
          style={{ top: '10%', right: '10%' }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute w-[400px] h-[400px] rounded-full bg-pink-100/50 blur-3xl"
          style={{ bottom: '20%', left: '5%' }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Floating Geometric Shapes */}
        <motion.div
          className="absolute w-20 h-20 border-2 border-purple-200 rounded-lg"
          style={{ top: '15%', left: '15%' }}
          animate={{
            rotate: [0, 360],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
        
        <motion.div
          className="absolute w-16 h-16 bg-pink-100 rounded-full"
          style={{ top: '60%', right: '20%' }}
          animate={{
            scale: [1, 1.2, 1],
            y: [0, 15, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        <motion.div
          className="absolute w-12 h-12 border-2 border-cyan-200"
          style={{ top: '40%', right: '15%', borderRadius: '30%' }}
          animate={{
            rotate: [0, -360],
            x: [0, 10, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'linear',
          }}
        />

        <motion.div
          className="absolute w-24 h-24 border-2 border-orange-200 rounded-full"
          style={{ bottom: '30%', left: '10%' }}
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div 
            className="w-full h-full" 
            style={{
              backgroundImage: 'linear-gradient(#5956E9 1px, transparent 1px), linear-gradient(90deg, #5956E9 1px, transparent 1px)',
              backgroundSize: '50px 50px',
            }}
          />
        </div>

        {/* Animated Dots */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-purple-300 rounded-full"
            style={{
              top: `${Math.random() * 80 + 10}%`,
              left: `${Math.random() * 80 + 10}%`,
            }}
            animate={{
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: 'easeInOut',
            }}
          />
        ))}

        {/* Decorative Lines */}
        <motion.div
          className="absolute w-64 h-0.5 bg-gradient-to-r from-transparent via-purple-200 to-transparent"
          style={{ top: '25%', right: '5%' }}
          animate={{
            scaleX: [0.5, 1, 0.5],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        <motion.div
          className="absolute w-48 h-0.5 bg-gradient-to-r from-transparent via-pink-200 to-transparent"
          style={{ bottom: '35%', left: '8%' }}
          animate={{
            scaleX: [0.5, 1, 0.5],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
        />
      </div>

      {/* Content */}
      <div className="container-custom relative z-10 py-20">
        <div className="max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <span className="inline-block px-5 py-2 rounded-full bg-[#5956E9]/10 text-[#5956E9] text-sm font-bold border-2 border-[#5956E9]/20">
                  {currentSlide.badge}
                </span>
              </motion.div>

              {/* Title */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h1 className="text-[var(--text-primary)] mb-0">{currentSlide.title}</h1>
              </motion.div>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-xl text-[var(--text-secondary)] leading-relaxed max-w-3xl"
              >
                {currentSlide.description}
              </motion.p>

              {/* Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-wrap items-center gap-4"
              >
                <button
                  onClick={currentSlide.primaryButton.onClick}
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-[#5956E9] text-white text-base font-bold hover:bg-[#4845d1] transition-all duration-300"
                >
                  {currentSlide.primaryButton.text}
                  <ArrowRight size={20} />
                </button>

                {currentSlide.secondaryButton && (
                  <button
                    onClick={currentSlide.secondaryButton.onClick}
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-transparent text-[#5956E9] text-base font-bold border-2 border-[#5956E9] hover:bg-[#5956E9]/10 transition-all duration-300"
                  >
                    <Play size={20} />
                    {currentSlide.secondaryButton.text}
                  </button>
                )}
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute left-8 right-8 top-1/2 -translate-y-1/2 flex justify-between items-center pointer-events-none z-20">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={goToPrevious}
          className="pointer-events-auto w-12 h-12 rounded-full bg-white border-2 border-[#EEEEF2] text-[#5956E9] flex items-center justify-center hover:border-[#5956E9] hover:bg-[#5956E9]/5 transition-all duration-300"
        >
          <ChevronLeft size={24} />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={goToNext}
          className="pointer-events-auto w-12 h-12 rounded-full bg-white border-2 border-[#EEEEF2] text-[#5956E9] flex items-center justify-center hover:border-[#5956E9] hover:bg-[#5956E9]/5 transition-all duration-300"
        >
          <ChevronRight size={24} />
        </motion.button>
      </div>

      {/* Dots Navigation */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className="group relative"
          >
            <div
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'w-12 bg-[#5956E9]'
                  : 'w-2 bg-[#5956E9]/30 group-hover:bg-[#5956E9]/50'
              }`}
            />
          </button>
        ))}
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 hidden md:block"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-[#5956E9]/50 cursor-pointer hover:text-[#5956E9] transition-colors"
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
        >
          <span className="text-xs font-semibold uppercase tracking-wider">Scroll</span>
          <div className="w-6 h-10 rounded-full border-2 border-current p-1">
            <motion.div
              animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1 h-2 rounded-full bg-current mx-auto"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}