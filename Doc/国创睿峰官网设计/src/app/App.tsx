import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import { Navbar } from '@/app/components/Navbar';
import { Footer } from '@/app/components/Footer';
import { HomePage } from '@/app/pages/HomePage';
import { DigitalHallPage } from '@/app/pages/DigitalHallPage';
import { EducationPage } from '@/app/pages/EducationPage';
import { PlatformPage } from '@/app/pages/PlatformPage';
import { AIPage } from '@/app/pages/AIPage';
import { AboutPage } from '@/app/pages/AboutPage';

export default function App() {
  const [lang, setLang] = useState<'zh' | 'en'>('zh');

  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Navbar lang={lang} onLangChange={setLang} />
        
        <Routes>
          {/* Chinese Routes */}
          <Route path="/" element={<HomePage lang="zh" />} />
          <Route path="/digital-hall" element={<DigitalHallPage lang="zh" />} />
          <Route path="/education" element={<EducationPage lang="zh" />} />
          <Route path="/platform" element={<PlatformPage lang="zh" />} />
          <Route path="/ai" element={<AIPage lang="zh" />} />
          <Route path="/about" element={<AboutPage lang="zh" />} />

          {/* English Routes */}
          <Route path="/en" element={<HomePage lang="en" />} />
          <Route path="/en/digital-hall" element={<DigitalHallPage lang="en" />} />
          <Route path="/en/education" element={<EducationPage lang="en" />} />
          <Route path="/en/platform" element={<PlatformPage lang="en" />} />
          <Route path="/en/ai" element={<AIPage lang="en" />} />
          <Route path="/en/about" element={<AboutPage lang="en" />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <Footer lang={lang} />
      </div>
    </Router>
  );
}