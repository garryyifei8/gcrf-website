import { motion } from 'motion/react';
import { Button } from '@/app/components/Button';
import { ArrowRight, Play } from 'lucide-react';

interface HeroProps {
  badge?: string;
  title: string;
  description: string;
  primaryButton?: { text: string; onClick: () => void };
  secondaryButton?: { text: string; onClick: () => void };
  stats?: Array<{ value: string; label: string }>;
}

export function Hero({
  badge,
  title,
  description,
  primaryButton,
  secondaryButton,
  stats,
}: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-purple-50/30 to-pink-50/30 pt-24 pb-20">
      {/* Decorative Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large floating shapes */}
        <motion.div
          className="shape-blob shape-blob-purple"
          style={{
            width: '500px',
            height: '500px',
            top: '10%',
            left: '-10%',
          }}
          animate={{
            y: [0, 30, 0],
            x: [0, 20, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="shape-blob shape-blob-pink"
          style={{
            width: '600px',
            height: '600px',
            bottom: '-10%',
            right: '-10%',
          }}
          animate={{
            y: [0, -40, 0],
            x: [0, -30, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="shape-blob shape-blob-blue"
          style={{
            width: '400px',
            height: '400px',
            top: '50%',
            right: '20%',
          }}
          animate={{
            y: [0, 20, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          {/* Badge */}
          {badge && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[var(--border-light)] shadow-md text-sm font-semibold text-[var(--text-primary)]">
                <span className="w-2 h-2 rounded-full bg-gradient-primary animate-pulse" />
                {badge}
              </span>
            </motion.div>
          )}

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="px-4"
          >
            <span className="gradient-text">{title}</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl text-[var(--text-secondary)] max-w-3xl mx-auto leading-relaxed px-4"
          >
            {description}
          </motion.p>

          {/* Buttons */}
          {(primaryButton || secondaryButton) && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap items-center justify-center gap-4 pt-6"
            >
              {primaryButton && (
                <Button
                  variant="primary"
                  size="lg"
                  onClick={primaryButton.onClick}
                  icon={<ArrowRight size={20} />}
                >
                  {primaryButton.text}
                </Button>
              )}
              {secondaryButton && (
                <Button
                  variant="outline"
                  size="lg"
                  onClick={secondaryButton.onClick}
                  icon={<Play size={20} />}
                >
                  {secondaryButton.text}
                </Button>
              )}
            </motion.div>
          )}

          {/* Stats */}
          {stats && stats.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="pt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className="space-y-2"
                >
                  <div className="text-4xl md:text-5xl font-black gradient-text">
                    {stat.value}
                  </div>
                  <div className="text-sm text-[var(--text-muted)] font-semibold uppercase tracking-wide">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>

        {/* Floating Elements */}
        <motion.div
          className="absolute top-1/4 left-[10%] w-16 h-16 rounded-2xl bg-gradient-primary opacity-10 blur-sm"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-[15%] w-20 h-20 rounded-full bg-gradient-secondary opacity-10 blur-sm"
          animate={{
            y: [0, 20, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-[var(--text-muted)] cursor-pointer hover:text-[var(--color-primary)] transition-colors"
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