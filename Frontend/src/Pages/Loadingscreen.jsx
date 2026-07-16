import React, { useEffect, useMemo, useState } from "react";
import { BrainCircuit, Sparkles } from "lucide-react";
import '../styles/LoadingScreen.css';


const LOADING_MESSAGES = [
  "Analyzing subject knowledge...",
  "Generating question set...",
  "Calibrating difficulty levels...",
  "Building assessment experience...",
  "Almost ready...",
];

const MESSAGE_INTERVAL_MS = 2200;

function AmbientBackground() {
  const particles = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 12,
        duration: 16 + Math.random() * 14,
        size: 2 + Math.random() * 3,
      })),
    []
  );

  return (
    <div className="ls-ambient" aria-hidden="true">
      <div className="ls-orb ls-orb--purple" />
      <div className="ls-orb ls-orb--blue" />
      <div className="ls-orb ls-orb--cyan" />
      <div className="ls-particles">
        {particles.map((p) => (
          <span
            key={p.id}
            className="ls-particle"
            style={{
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

function AiEmblem() {
  return (
    <div className="ls-emblem">
      <div className="ls-emblem__ring ls-emblem__ring--outer" />
      <div className="ls-emblem__ring ls-emblem__ring--inner" />
      <div className="ls-emblem__glow" />
      <div className="ls-emblem__core">
        <BrainCircuit size={38} strokeWidth={1.6} />
      </div>
      <Sparkles size={16} className="ls-emblem__sparkle ls-emblem__sparkle--a" />
      <Sparkles size={12} className="ls-emblem__sparkle ls-emblem__sparkle--b" />
    </div>
  );
}

export default function LoadingScreen({
  title = "Generating Your Assessment",
  subtitle = "ExamSphere AI is preparing personalized questions based on your selected subject.",
}) {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, MESSAGE_INTERVAL_MS);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="ls-page" role="status" aria-live="polite">
      <AmbientBackground />

      <div className="ls-card">
        <AiEmblem />

        <h1 className="ls-card__title">{title}</h1>
        <p className="ls-card__subtitle">{subtitle}</p>

        <div className="ls-progress">
          <div className="ls-progress__track">
            <div className="ls-progress__fill">
              <span className="ls-progress__shimmer" />
            </div>
          </div>
        </div>

        <div className="ls-status">
          <span className="ls-status__dot" />
          <span key={messageIndex} className="ls-status__text">
            {LOADING_MESSAGES[messageIndex]}
          </span>
        </div>
      </div>
    </div>
  );
}