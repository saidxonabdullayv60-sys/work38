import { lazy, Suspense, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Crosshair } from "lucide-react";

const Scene3D = lazy(() => import("./Scene3D"));

const HERO_VIDEO =
  "https://videos.pexels.com/video-files/7942902/7942902-uhd_2732_1440_25fps.mp4";

export default function HeroSection() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const rotationY = useTransform(scrollYProgress, [0, 1], [0, Math.PI * 0.7]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0]);

  return (
    <section ref={heroRef} id="home" className="hero">
      <div className="hero__video-layer" aria-hidden="true">
        <video
          className="hero__video"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="https://images.pexels.com/videos/7942902/action-adult-at-home-blood-7942902.jpeg?auto=compress&cs=tinysrgb&w=1920"
        >
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>
      </div>
      <div className="hero__scrim" />
      <div className="hero__ambient" />
      <div className="hero__scene">
        <Suspense fallback={null}>
          <Scene3D rotationY={rotationY} />
        </Suspense>
      </div>

      <div className="hero__content">
        <motion.div
          className="hero__copy"
          style={{ y: contentY, opacity: contentOpacity }}
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            className="hero__badge"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7 }}
          >
            <span className="hero__badge-dot" />
            Next generation gaming
          </motion.div>

          <motion.h1
            className="hero__title"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.9 }}
          >
            <span>Beyond</span>
            <span className="hero__title-accent">the game.</span>
          </motion.h1>

          <motion.p
            className="hero__description"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.8 }}
          >
            Enter the next dimension of gaming. Discover epic gameplay, creative
            experiences, cinematic worlds, and the future of digital
            entertainment.
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.8 }}
          >
            <motion.a
              href="#showcase"
              className="neon-button"
              whileHover={{ y: -5, scale: 1.035 }}
              whileTap={{ scale: 0.96 }}
            >
              <Crosshair size={17} aria-hidden="true" />
              Explore TitanX
              <ArrowUpRight size={16} aria-hidden="true" />
            </motion.a>
            <motion.a
              href="#contact"
              className="outline-button"
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.96 }}
            >
              Join the community
              <ArrowDownRight size={16} aria-hidden="true" />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      <div className="hero__bottom">
        <div className="hero__meta">TitanX / Gaming Studio</div>
        <div className="hero__scroll">
          Scroll to explore <span className="hero__scroll-line" />
        </div>
      </div>
    </section>
  );
}
