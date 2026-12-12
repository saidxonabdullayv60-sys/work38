import { useEffect } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  AudioLines,
  Cpu,
  Crosshair,
  Orbit,
  UsersRound,
} from "lucide-react";
import { useRef } from "react";

const features = [
  {
    className: "feature-card--performance",
    color: "cyan",
    icon: Cpu,
    eyebrow: "Performance",
    title: "Built for the impossible.",
    description:
      "A precision-tuned engine keeps every frame fluid, responsive, and ready for the next challenge.",
    stat: { value: 120, suffix: "+", label: "FPS" },
  },
  {
    className: "feature-card--visuals",
    color: "red",
    icon: Orbit,
    eyebrow: "Visual fidelity",
    title: "Worlds without limits.",
    description:
      "Step into vivid environments shaped by dynamic light, rich detail, and cinematic scale.",
    stat: { value: 4, suffix: "K", label: "Ray tracing" },
  },
  {
    className: "feature-card--community",
    color: "red",
    icon: UsersRound,
    eyebrow: "Community",
    title: "Play as one.",
    description:
      "Find your squad, build rivalries, and make every match a story worth sharing.",
    stat: { value: 2.5, suffix: "M+", label: "Players" },
  },
  {
    className: "feature-card--sound",
    color: "cyan",
    icon: AudioLines,
    eyebrow: "Immersion",
    title: "Hear every heartbeat.",
    description:
      "Spatial sound puts you in the center of the action, so every detail has a direction.",
    stat: null,
  },
];

function AnimatedStat({ value, suffix, label }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.55 });
  const count = useMotionValue(0);
  const springCount = useSpring(count, { duration: 1500, bounce: 0 });
  const displayedCount = useTransform(springCount, (current) => {
    const formatted =
      value % 1 === 0 ? Math.round(current).toString() : current.toFixed(1);
    return `${formatted}${suffix}`;
  });

  useEffect(() => {
    if (!isInView) return undefined;
    const controls = animate(count, value, { duration: 1.5, ease: "easeOut" });
    return () => controls.stop();
  }, [count, isInView, value]);

  return (
    <div className="feature-stat" ref={ref}>
      <motion.span className="feature-stat__value">{displayedCount}</motion.span>
      <span className="feature-stat__label">{label}</span>
    </div>
  );
}

function TiltCard({ feature, index }) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 180, damping: 22 });
  const springY = useSpring(rotateY, { stiffness: 180, damping: 22 });
  const Icon = feature.icon;

  function handlePointerMove(event) {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    rotateX.set(y * -7);
    rotateY.set(x * 7);
  }

  function resetTilt() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.article
      className={`feature-card feature-card--${feature.color} ${feature.className}`}
      style={{ rotateX: springX, rotateY: springY }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
    >
      <div className="feature-card__topline">
        <span className="feature-card__icon">
          <Icon size={19} aria-hidden="true" />
        </span>
        <span className="feature-card__eyebrow">{feature.eyebrow}</span>
        <span className="feature-card__index">
          0{index + 1} <Crosshair size={13} aria-hidden="true" />
        </span>
      </div>
      <div className="feature-card__body">
        <h3>{feature.title}</h3>
        <p>{feature.description}</p>
        {feature.stat ? (
          <AnimatedStat {...feature.stat} />
        ) : (
          <div className="sound-visual" aria-hidden="true">
            {[22, 38, 56, 32, 68, 46, 28, 54, 35, 18, 42].map(
              (height, waveIndex) => (
                <span key={waveIndex} style={{ "--wave-height": `${height}px` }} />
              ),
            )}
          </div>
        )}
      </div>
      <span className="feature-card__glow" aria-hidden="true" />
    </motion.article>
  );
}

export default function BentoGrid() {
  return (
    <section className="features-section section-shell" id="features">
      <div className="section-heading">
        <span className="eyebrow">The TitanX advantage</span>
        <h2>
          POWER UP
          <br />
          <span className="text-gradient">YOUR PLAY.</span>
        </h2>
        <p>
          Every detail engineered to keep you immersed, connected, and one move
          ahead.
        </p>
      </div>

      <div className="feature-grid">
        {features.map((feature, index) => (
          <TiltCard key={feature.className} feature={feature} index={index} />
        ))}
      </div>
    </section>
  );
}
