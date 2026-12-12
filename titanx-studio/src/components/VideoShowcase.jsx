import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";

const videos = [
  {
    title: "Into the unknown",
    category: "Cinematic worlds",
    tag: "WORLD 01",
    video:
      "https://videos.pexels.com/video-files/7942902/7942902-uhd_2732_1440_25fps.mp4",
    poster:
      "https://images.pexels.com/videos/7942902/action-adult-at-home-blood-7942902.jpeg?auto=compress&cs=tinysrgb&w=1200",
    color: "cyan",
  },
  {
    title: "Play without limits",
    category: "Community",
    tag: "SQUAD UP",
    video:
      "https://videos.pexels.com/video-files/8888807/8888807-uhd_1440_2732_25fps.mp4",
    poster:
      "https://images.pexels.com/videos/8888807/pexels-photo-8888807.jpeg?auto=compress&cs=tinysrgb&w=1200",
    color: "red",
  },
  {
    title: "Own the moment",
    category: "Next-level action",
    tag: "PLAYER 01",
    video:
      "https://videos.pexels.com/video-files/7774947/7774947-uhd_1440_2560_30fps.mp4",
    poster:
      "https://images.pexels.com/videos/7774947/action-adult-apartment-beautiful-7774947.jpeg?auto=compress&cs=tinysrgb&w=1200",
    color: "cyan",
  },
];

function playPreview(video) {
  if (!video) return;
  void video.play().catch((error) => {
    if (error.name !== "AbortError") {
      console.error("Unable to play the video preview.", error);
    }
  });
}

function pausePreview(video) {
  if (!video) return;
  video.pause();
  video.currentTime = 0;
}

function VideoCard({ video, index }) {
  const videoRef = useRef(null);

  return (
    <motion.article
      className={`showcase-card showcase-card--${video.color}`}
      onMouseEnter={() => playPreview(videoRef.current)}
      onMouseLeave={() => pausePreview(videoRef.current)}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.1 }}
    >
      <video
        ref={videoRef}
        className="showcase-card__video"
        muted
        playsInline
        loop
        preload="none"
        poster={video.poster}
        aria-label={`${video.title} video preview`}
      >
        <source src={video.video} type="video/mp4" />
      </video>
      <div className="showcase-card__overlay" aria-hidden="true" />
      <span className="showcase-card__tag glass-panel">
        <span /> {video.tag}
      </span>
      <span className="showcase-card__play" aria-hidden="true">
        <Play size={16} fill="currentColor" />
      </span>
      <div className="showcase-card__caption">
        <span>{video.category}</span>
        <h3>{video.title}</h3>
      </div>
      <a
        className="showcase-card__link"
        href="https://www.pexels.com/license/"
        target="_blank"
        rel="noreferrer"
        aria-label={`${video.title} — view Pexels license`}
      >
        <ArrowUpRight size={17} aria-hidden="true" />
      </a>
    </motion.article>
  );
}

export default function VideoShowcase() {
  return (
    <section className="showcase-section section-shell" id="showcase">
      <div className="showcase-heading">
        <div className="section-heading section-heading--left">
          <span className="eyebrow">From the arena</span>
          <h2>
            SEE THE
            <br />
            <span className="text-gradient">WORLD DIFFERENT.</span>
          </h2>
        </div>
        <p>
          A glimpse into the energy, stories, and people that make every TitanX
          moment unforgettable.
        </p>
      </div>

      <div className="showcase-grid">
        {videos.map((video, index) => (
          <VideoCard key={video.tag} video={video} index={index} />
        ))}
      </div>
    </section>
  );
}
