import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Trophy,
  Target,
  ListChecks,
  CheckCircle2,
  Percent,
  LayoutDashboard,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import '../styles/ResultPage.css';

/* -------------------------------------------------------------------------
   Performance tiers
------------------------------------------------------------------------- */
function getPerformanceTier(percentage) {
  if (percentage >= 90) {
    return {
      label: "Outstanding Performance",
      subtitle: "You've mastered this topic. Exceptional work.",
      tone: "excellent",
    };
  }
  if (percentage >= 75) {
    return {
      label: "Great Work",
      subtitle: "Solid understanding — you're well ahead of the curve.",
      tone: "great",
    };
  }
  if (percentage >= 50) {
    return {
      label: "Good Effort",
      subtitle: "You're on the right track. A little more practice will help.",
      tone: "good",
    };
  }
  return {
    label: "Keep Practicing",
    subtitle: "Every attempt sharpens your understanding. Try again.",
    tone: "low",
  };
}

/* -------------------------------------------------------------------------
   Circular progress ring
------------------------------------------------------------------------- */
function CircularProgress({ percentage, tone }) {
  const [animatedValue, setAnimatedValue] = useState(0);
  const radius = 88;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    const timeout = setTimeout(() => setAnimatedValue(percentage), 150);
    return () => clearTimeout(timeout);
  }, [percentage]);

  const offset = circumference - (animatedValue / 100) * circumference;

  return (
    <div className={`rp-ring rp-ring--${tone}`}>
      <svg viewBox="0 0 200 200" className="rp-ring__svg">
        <circle
          className="rp-ring__track"
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          strokeWidth="14"
        />
        <circle
          className="rp-ring__fill"
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="rp-ring__center">
        <span className="rp-ring__value">{Math.round(animatedValue)}%</span>
        <span className="rp-ring__label">Accuracy</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------
   Ambient background — floating gradient blobs
------------------------------------------------------------------------- */
function AmbientBackground() {
  return (
    <div className="rp-ambient" aria-hidden="true">
      <div className="rp-blob rp-blob--purple" />
      <div className="rp-blob rp-blob--blue" />
      <div className="rp-blob rp-blob--cyan" />
    </div>
  );
}

/* -------------------------------------------------------------------------
   Stat card
------------------------------------------------------------------------- */
function StatCard({ icon, label, value, accent }) {
  return (
    <div className="rp-stat-card">
      <div className={`rp-stat-card__icon rp-stat-card__icon--${accent}`}>{icon}</div>
      <div className="rp-stat-card__body">
        <span className="rp-stat-card__value">{value}</span>
        <span className="rp-stat-card__label">{label}</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------
   Main ResultPage component
------------------------------------------------------------------------- */
export default function ResultPage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  // Fallback data in case the page is opened without router state
  const {
    score = 0,
    totalQuestions = 0,
    percentage = 0,
  } = state || {};

  const correctAnswers = score;
  const tier = useMemo(() => getPerformanceTier(percentage), [percentage]);

  return (
    <div className="rp-page">
      <AmbientBackground />

      <div className="rp-shell">
        {/* Hero result card */}
        <section className="rp-hero">
          <div className={`rp-hero__icon rp-hero__icon--${tier.tone}`}>
            <Trophy size={34} />
          </div>
          <h1 className="rp-hero__title">Exam Completed</h1>
          <p className="rp-hero__subtitle">{tier.subtitle}</p>

          <div className="rp-hero__ring-wrap">
            <CircularProgress percentage={percentage} tone={tier.tone} />
          </div>

          <div className={`rp-performance-badge rp-performance-badge--${tier.tone}`}>
            <Sparkles size={15} />
            {tier.label}
          </div>
        </section>

        {/* Statistics section */}
        <section className="rp-stats">
          <StatCard
            icon={<Target size={20} />}
            label="Score"
            value={`${score} / ${totalQuestions}`}
            accent="purple"
          />
          <StatCard
            icon={<ListChecks size={20} />}
            label="Total Questions"
            value={totalQuestions}
            accent="blue"
          />
          <StatCard
            icon={<CheckCircle2 size={20} />}
            label="Correct Answers"
            value={correctAnswers}
            accent="cyan"
          />
          <StatCard
            icon={<Percent size={20} />}
            label="Accuracy"
            value={`${percentage}%`}
            accent="purple"
          />
        </section>

        {/* Progress bar visualization */}
        <section className="rp-progress-card">
          <div className="rp-progress-card__labels">
            <span>Overall Accuracy</span>
            <span>{percentage}%</span>
          </div>
          <div className="rp-progress-card__track">
            <div
              className="rp-progress-card__fill"
              style={{ width: `${Math.min(percentage, 100)}%` }}
            />
          </div>
        </section>

        {/* Action buttons */}
        <section className="rp-actions">
          <button
            type="button"
            className="rp-btn rp-btn--ghost"
            onClick={() => navigate("/dashboard")}
          >
            <LayoutDashboard size={18} />
            Back to Dashboard
          </button>
          <button
            type="button"
            className="rp-btn rp-btn--primary"
            onClick={() => navigate("/exam")}
          >
            <RotateCcw size={18} />
            Take Another Exam
          </button>
        </section>
      </div>
    </div>
  );
}