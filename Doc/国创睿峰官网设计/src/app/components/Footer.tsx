import { ArrowUp } from 'lucide-react';
import { motion } from 'motion/react';

interface FooterProps {
  lang?: 'zh' | 'en';
}

export function Footer({ lang = 'zh' }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-white border-t border-[var(--border-light)] pt-16 pb-8">
      <div className="container-custom">
        {/* Main Footer Content */}
        <div className="text-center space-y-6 mb-12">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center gap-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center shadow-colored">
                <span className="text-white font-black text-2xl">G</span>
              </div>
              <div className="text-left">
                <h3 className="text-xl font-bold text-[var(--text-primary)]">国创睿峰</h3>
                <p className="text-sm text-[var(--text-secondary)]">
                  {lang === 'zh' ? '数字视觉全场景专家' : 'Digital Visual Expert'}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Divider */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-[var(--border-default)] to-transparent" />

          {/* Copyright */}
          <div className="space-y-2">
            <p className="text-sm text-[var(--text-secondary)]">
              © {new Date().getFullYear()} {lang === 'zh' ? '深圳国创睿峰科技有限公司 版权所有' : 'GCRF Technology Co., Ltd. All rights reserved.'}
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              {lang === 'zh' ? '粤ICP备XXXXXXXX号' : 'Registration No: XXXXXXXX'}
            </p>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <motion.button
        onClick={scrollToTop}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 w-14 h-14 rounded-xl bg-gradient-primary text-white shadow-colored hover:shadow-lg z-50 flex items-center justify-center group transition-all duration-300"
        aria-label={lang === 'zh' ? '返回顶部' : 'Back to top'}
      >
        <ArrowUp size={24} className="group-hover:-translate-y-1 transition-transform duration-300" />
      </motion.button>
    </footer>
  );
}
