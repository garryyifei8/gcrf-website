import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { SectionHeader } from '@/app/components/SectionHeader';

interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
}

interface TestimonialSectionProps {
  testimonials: Testimonial[];
  lang?: 'zh' | 'en';
}

export function TestimonialSection({ testimonials, lang = 'zh' }: TestimonialSectionProps) {
  return (
    <section className="section-py relative bg-[var(--bg-secondary)]">
      <div className="container-custom relative z-10">
        <SectionHeader
          badge={lang === 'zh' ? '客户评价' : 'Testimonials'}
          title={lang === 'zh' ? '客户的认可是我们前进的动力' : 'Client Recognition Drives Us Forward'}
          description={lang === 'zh' ? '倾听客户声音，持续优化服务' : 'Listening to clients, continuously improving services'}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group h-full"
            >
              <div className="relative h-full p-8 rounded-xl bg-white border-2 border-[#EEEEF2] hover:border-[#5956E9] transition-all duration-300">
                {/* Quote Icon */}
                <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                  <Quote size={48} className="text-[#5956E9]" />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                {/* Content */}
                <p className="text-[var(--text-secondary)] leading-relaxed mb-6 relative z-10">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#5956E9] flex items-center justify-center text-white font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-[var(--text-primary)]">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-[var(--text-muted)]">
                      {testimonial.role} · {testimonial.company}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}