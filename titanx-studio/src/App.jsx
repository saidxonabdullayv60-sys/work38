import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import BentoGrid from "./components/BentoGrid";
import VideoShowcase from "./components/VideoShowcase";
import Footer from "./components/Footer";

function CursorFollower() {
  const [enabled, setEnabled] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 220, damping: 28, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 220, damping: 28, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateEnabled = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };
    const moveCursor = (event) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };

    updateEnabled();
    finePointer.addEventListener("change", updateEnabled);
    reducedMotion.addEventListener("change", updateEnabled);
    window.addEventListener("pointermove", moveCursor);

    return () => {
      finePointer.removeEventListener("change", updateEnabled);
      reducedMotion.removeEventListener("change", updateEnabled);
      window.removeEventListener("pointermove", moveCursor);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <motion.span
      className="cursor-follower"
      style={{ x: springX, y: springY }}
      aria-hidden="true"
    />
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <BentoGrid />
        <VideoShowcase />
      </main>
      <Footer />
      <CursorFollower />
    </>
  );
}
