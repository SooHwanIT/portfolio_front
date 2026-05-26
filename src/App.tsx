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

      {/* Sections */}
      <main>
        <HeroSection />
        <About />
        <Divider />
        <TechStack />
        <Divider />
        <Awards />
        <Divider />
        <BentoGrid />
        <Divider />
        <Timeline />
        <Divider />
        <Education />
        <Divider />
        <PhotoGallery />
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
