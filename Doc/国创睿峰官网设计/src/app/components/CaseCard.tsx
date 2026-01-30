import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface CaseCardProps {
  tag: string;
  title: string;
  description: string;
  delay?: number;
  imageUrl?: string;
}

export function CaseCard({ tag, title, description, delay = 0, imageUrl }: CaseCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className="group h-full"
    >
      <div className="relative h-full rounded-xl bg-white border-2 border-[#EEEEF2] hover:border-[#5956E9] overflow-hidden transition-all duration-300">
        {/* Image Placeholder */}
        <div className="relative h-48 bg-gradient-to-br from-purple-100 to-pink-100 overflow-hidden">
          {imageUrl ? (
            <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                className="w-20 h-20 rounded-full bg-white/50"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            </div>
          )}
          
          {/* Tag */}
          <div className="absolute top-4 left-4">
            <span className="inline-block px-3 py-1 rounded-full bg-white text-[#5956E9] text-xs font-bold">
              {tag}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h4 className="text-lg font-bold text-[var(--text-primary)] mb-2 group-hover:text-[#5956E9] transition-colors duration-300">
            {title}
          </h4>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{description}</p>
        </div>
      </div>
    </motion.div>
  );
}