/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { useState, useEffect } from "react";
import { Scene } from "./components/Scene";
import { Navbar } from "./components/Navbar";
import { CustomCursor } from "./components/CustomCursor";
import { ScrollToTop } from "./components/ScrollToTop";

import Home from "./pages/Home";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import About from "./pages/About";
import Contact from "./pages/Contact";
import { Chatbot } from "./components/Chatbot";

function AnimatedRoutes() {
  const location = useLocation();
  const [isRouting, setIsRouting] = useState(false);

  useEffect(() => {
    setIsRouting(true);
    const timer = setTimeout(() => {
      setIsRouting(false);
    }, 600); // Syncs with the typical page transition duration
    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <>
      {/* Subtle Loading Progress Bar */}
      <AnimatePresence>
        {isRouting && (
          <motion.div
            initial={{ scaleX: 0, opacity: 1 }}
            animate={{ scaleX: 1, opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent-glow z-[9999] origin-left"
          />
        )}
      </AnimatePresence>

      {/* Subtle Bottom-Right Loader */}
      <AnimatePresence>
        {isRouting && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
            className="fixed bottom-6 right-6 z-[9999] p-3 rounded-full bg-[#000000]/60 backdrop-blur-xl border border-white/10 flex items-center justify-center glow-shadow"
          >
            <div className="w-5 h-5 border-2 border-primary/30 border-t-secondary rounded-full animate-[spin_1s_linear_infinite]" />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </AnimatePresence>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen text-white font-sans selection:bg-primary/30 selection:text-secondary relative">
        {/* Ambient Background Glows */}
        <div className="fixed top-[-20%] left-[-10%] w-[600px] h-[600px] bg-primary opacity-20 rounded-full blur-[150px] pointer-events-none z-0" />
        <div className="fixed bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-secondary opacity-10 rounded-full blur-[120px] pointer-events-none z-0" />
        <div className="fixed top-[40%] right-[10%] w-[300px] h-[300px] bg-accent-glow opacity-10 rounded-full blur-[100px] pointer-events-none z-0" />

        {/* Global 3D Background */}
        <Scene />
        
        {/* Custom Mouse Cursor (hidden on touch devices) */}
        <div className="hidden lg:block">
          <CustomCursor />
        </div>

        {/* Global Navigation */}
        <Navbar />

        {/* Page Content Setup */}
        <main className="relative z-10 w-full overflow-hidden min-h-[calc(100vh-4px)] flex flex-col">
          <div className="flex-grow">
            <AnimatedRoutes />
          </div>
          {/* Bottom Decorative Bar */}
          <div className="h-1 w-full bg-gradient-to-r from-transparent via-primary to-transparent opacity-30 mt-auto" />
        </main>
        
        <Chatbot />
      </div>
    </BrowserRouter>
  );
}
