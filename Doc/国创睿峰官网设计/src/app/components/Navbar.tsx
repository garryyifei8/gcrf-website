import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  lang?: 'zh' | 'en';
  onLangChange?: (lang: 'zh' | 'en') => void;
}

const navItems = {
  zh: [
    { name: '首页', path: '/' },
    { name: '数字展馆', path: '/digital-hall' },
    { name: '数字教育', path: '/education' },
    { name: '数字平台', path: '/platform' },
    { name: 'AI应用', path: '/ai' },
    { name: '关于我们', path: '/about' },
  ],
  en: [
    { name: 'Home', path: '/en' },
    { name: 'Digital Hall', path: '/en/digital-hall' },
    { name: 'Education', path: '/en/education' },
    { name: 'Platform', path: '/en/platform' },
    { name: 'AI Apps', path: '/en/ai' },
    { name: 'About', path: '/en/about' },
  ],
};

export function Navbar({ lang = 'zh', onLangChange }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const items = navItems[lang];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md'
            : 'bg-transparent'
        }`}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-20 lg:h-24">
            {/* Logo */}
            <Link to={lang === 'zh' ? '/' : '/en'} className="relative z-10">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
                  <span className="text-white font-black text-xl">G</span>
                </div>
                <span className="text-xl font-bold text-[var(--text-primary)] hidden sm:block">
                  国创睿峰
                </span>
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {items.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="relative px-4 py-2 group"
                  >
                    <span
                      className={`text-sm font-semibold transition-colors duration-200 ${
                        isActive
                          ? 'text-[var(--color-primary)]'
                          : 'text-[var(--text-primary)] group-hover:text-[var(--color-primary)]'
                      }`}
                    >
                      {item.name}
                    </span>
                    {isActive && (
                      <motion.div
                        layoutId="navbar-indicator"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-primary rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    {!isActive && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-primary rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-3">
              {/* Language Toggle */}
              <button
                onClick={() => onLangChange?.(lang === 'zh' ? 'en' : 'zh')}
                className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--border-default)] hover:border-[var(--color-primary)] text-sm font-medium text-[var(--text-primary)] hover:text-[var(--color-primary)] transition-all duration-200"
              >
                <Globe size={16} />
                <span>{lang === 'zh' ? 'EN' : '中文'}</span>
              </button>

              {/* Contact Button (Desktop) */}
              <Link
                to={lang === 'zh' ? '/about' : '/en/about'}
                className="hidden lg:inline-flex"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 rounded-lg bg-gradient-primary text-white text-sm font-bold shadow-colored transition-all duration-300 hover:shadow-lg"
                >
                  {lang === 'zh' ? '联系我们' : 'Contact Us'}
                </motion.button>
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-[var(--bg-secondary)] text-[var(--text-primary)] transition-colors"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-20 left-0 right-0 z-40 lg:hidden bg-white border-b border-[var(--border-light)] shadow-lg"
          >
            <div className="container-custom py-6 space-y-1">
              {items.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block px-4 py-3 rounded-lg text-base font-semibold transition-all duration-200 ${
                      isActive
                        ? 'bg-gradient-primary text-white'
                        : 'text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]'
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
              
              <div className="pt-4 flex gap-3">
                <button
                  onClick={() => {
                    onLangChange?.(lang === 'zh' ? 'en' : 'zh');
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-[var(--border-default)] text-sm font-medium text-[var(--text-primary)]"
                >
                  <Globe size={16} />
                  {lang === 'zh' ? 'EN' : '中文'}
                </button>
                <Link
                  to={lang === 'zh' ? '/about' : '/en/about'}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex-1 px-4 py-3 rounded-lg bg-gradient-primary text-white text-sm font-bold text-center"
                >
                  {lang === 'zh' ? '联系我们' : 'Contact'}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
