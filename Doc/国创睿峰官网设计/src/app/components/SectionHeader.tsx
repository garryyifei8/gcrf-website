import { motion } from 'motion/react';

interface SectionHeaderProps {
  badge?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  badge,
  title,
  description,
  align = 'center',
}: SectionHeaderProps) {
  const alignmentClasses = {
    left: 'text-left',
    center: 'text-center mx-auto',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true, margin: '-50px' }}
      className={`max-w-3xl mb-16 space-y-5 ${alignmentClasses[align]}`}
    >
      {/* Badge */}
      {badge && (
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          viewport={{ once: true }}
          className={align === 'center' ? 'flex justify-center' : ''}
        >
          <span className="badge bg-gradient-primary text-white shadow-colored">
            {badge}
          </span>
        </motion.div>
      )}

      {/* Title */}
      <h2 className="text-[var(--text-primary)]">
        {title}
      </h2>

      {/* Description */}
      {description && (
        <p className="text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl">
          {description}
        </p>
      )}
    </motion.div>
  );
}
