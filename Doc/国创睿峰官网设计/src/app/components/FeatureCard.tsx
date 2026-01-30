import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  delay?: number;
  gradient?: 'primary' | 'secondary' | 'success' | 'warm';
}

export function FeatureCard({
  icon,
  title,
  description,
  delay = 0,
  gradient = 'primary',
}: FeatureCardProps) {
  const gradientStyles = {
    primary: 'bg-[#5956E9]',
    secondary: 'bg-[#FF6B6B]',
    success: 'bg-[#10B981]',
    warm: 'bg-[#FFD93D]',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className="group h-full"
    >
      <div className="relative h-full p-8 rounded-xl bg-white border-2 border-[#EEEEF2] hover:border-[#5956E9] transition-all duration-300">
        {/* Icon */}
        <div className="mb-5">
          <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl ${gradientStyles[gradient]} text-white group-hover:scale-110 transition-transform duration-300`}>
            {icon}
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-[var(--text-primary)] mb-3 group-hover:text-[#5956E9] transition-colors duration-300">
          {title}
        </h3>

        {/* Description */}
        <p className="text-[var(--text-secondary)] leading-relaxed">{description}</p>

        {/* Arrow Indicator */}
        <motion.div
          className="mt-6 flex items-center gap-2 text-[#5956E9] font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <span>了解更多</span>
          <motion.svg 
            width="16" 
            height="16" 
            viewBox="0 0 16 16" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            animate={{ x: [0, 4, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </motion.svg>
        </motion.div>
      </div>
    </motion.div>
  );
}