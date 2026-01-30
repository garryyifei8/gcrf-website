import { motion } from 'motion/react';

interface PageHeroProps {
  badge?: string;
  title: string;
  description?: string;
}

export function PageHero({ badge, title, description }: PageHeroProps) {
  return (
    <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-purple-50/30 to-pink-50/30 pt-32 pb-20">
      {/* Decorative Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="shape-blob shape-blob-purple"
          style={{
            width: '350px',
            height: '350px',
            top: '20%',
            left: '5%',
          }}
          animate={{
            y: [0, 20, 0],
            x: [0, 15, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="shape-blob shape-blob-pink"
          style={{
            width: '400px',
            height: '400px',
            bottom: '10%',
            right: '10%',
          }}
          animate={{
            y: [0, -25, 0],
            x: [0, -20, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          {/* Badge */}
          {badge && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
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
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <span className="gradient-text">{title}</span>
          </motion.h1>

          {/* Description */}
          {description && (
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed"
            >
              {description}
            </motion.p>
          )}
        </div>
      </div>
    </section>
  );
}
