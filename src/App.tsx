import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ModalProvider } from './context/ModalContext';
import { useLenis } from './hooks/useLenis';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { About } from './components/About';
import { TechStack } from './components/TechStack';
import { Awards } from './components/Awards';
import { BentoGrid } from './components/BentoGrid';
import { Timeline } from './components/Timeline';
import { Education } from './components/Education';
import { PhotoGallery } from './components/PhotoGallery';
import { Footer } from './components/Footer';
import { Modal } from './components/Modal';
import SectionGlowPulse from './components/SectionGlowPulse';

// ─── Section glow wrapper ─────────────────────────────────────────────────────
function WithGlow({ children, color }: { children: React.ReactNode; color: string }) {
  return (
    <div className="relative">
      <SectionGlowPulse color={color} />
      {children}
    </div>
  );
}

// ─── Help Button ─────────────────────────────────────────────────────────────
function HelpButton() {
  const [show, setShow] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-[90]">
      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-12 right-0 w-60 p-4 rounded-xl"
            style={{
              background: 'rgba(12,13,22,0.97)',
              border: '1px solid rgba(255,255,255,0.09)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
            }}
          >
            <p className="font-bold text-white/90 mb-2.5 text-sm">사이트 이용 방법</p>
            <ul className="space-y-2 text-white/55 text-xs leading-relaxed">
              <li>• 카드를 <strong className="text-white/75">클릭</strong>하면 상세 내용이 열립니다</li>
              <li>• <strong className="text-white/75">ESC</strong> 또는 배경 클릭으로 닫습니다</li>
              <li>• 상단 네비게이션으로 섹션 이동 가능합니다</li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        data-cursor
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
        onClick={() => setShow((v) => !v)}
        className="w-9 h-9 rounded-full flex items-center justify-center font-mono text-sm font-semibold transition-all duration-150 hover:scale-110"
        style={{
          background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(255,255,255,0.12)',
          color: 'rgba(255,255,255,0.45)',
        }}
        aria-label="사이트 이용 방법"
      >
        ?
      </button>
    </div>
  );
}

// ─── Section separator ────────────────────────────────────────────────────────
function Divider() {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div
        className="h-px w-full"
        style={{
          background:
            'linear-gradient(to right, transparent, rgba(255,255,255,0.06) 30%, rgba(255,255,255,0.06) 70%, transparent)',
        }}
      />
    </div>
  );
}

// ─── Inner App (needs to be inside ModalProvider) ────────────────────────────
function PortfolioApp() {
  useLenis();

  return (
    <div className="noise-bg min-h-screen bg-bg text-white">
      {/* Fixed UI */}
      <CustomCursor />
      <Navbar />
      <Modal />
      <HelpButton />

      {/* Sections */}
      <main>
        <HeroSection />
        <WithGlow color="rgba(110,231,183,1)"><About /></WithGlow>
        <Divider />
        <WithGlow color="rgba(96,165,250,1)"><TechStack /></WithGlow>
        <Divider />
        <WithGlow color="rgba(244,114,182,1)"><Awards /></WithGlow>
        <Divider />
        <WithGlow color="rgba(192,132,252,1)"><BentoGrid /></WithGlow>
        <Divider />
        <WithGlow color="rgba(129,140,248,1)"><Timeline /></WithGlow>
        <Divider />
        <WithGlow color="rgba(110,231,183,1)"><Education /></WithGlow>
        <Divider />
        <WithGlow color="rgba(192,132,252,1)"><PhotoGallery /></WithGlow>
      </main>

      <Footer />
    </div>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <ModalProvider>
      <PortfolioApp />
    </ModalProvider>
  );
}
