import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { CustomCursor } from './components/CustomCursor';
import { Preloader } from './components/Preloader';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { ComingSoon } from './pages/ComingSoon';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

function MainContent() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="min-h-screen"
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<ComingSoon />} />
          <Route path="/projects" element={<ComingSoon />} />
        </Routes>
      </motion.div>
      <Footer />
    </>
  );
}

export default function App() {
  // Use state to track preloader status
  // We can persist this in session storage if we want it only once per session, 
  // but for "Impression" it's cool every reload or just refresh.
  const [loading, setLoading] = useState(true);

  return (
    <BrowserRouter>
      <CustomCursor />

      <AnimatePresence mode="wait">
        {loading ? (
          <Preloader key="preloader" onComplete={() => setLoading(false)} />
        ) : (
          // We wrap MainContent in a div to AnimatePresence work with conditional rendering of the whole block
          // OR we rely on MainContent internal animation?
          // AnimatePresence works on direct children unmounting.
          // When loading becomes false, Preloader unmounts. MainContent mounts.
          <MainContent key="main" />
        )}
      </AnimatePresence>
    </BrowserRouter>
  );
}
