import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  Clock,
  ChevronLeft,
  ChevronRight,
  Send,
  CheckCircle2,
  Circle,
  BookOpen,
  Gauge,
  ListChecks,
  AlertTriangle,
} from "lucide-react";
import '../styles/ExamPage.css';
import { useParams, useNavigate } from "react-router-dom";
import Loadingscreen from "./Loadingscreen";

const URGENT_THRESHOLD_SECONDS = 5 * 60;

function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function AmbientBackground() {
  const particles = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 10,
        duration: 14 + Math.random() * 12,
        size: 2 + Math.random() * 3,
      })),
    []
  );

  return (
    <div className="es-ambient" aria-hidden="true">
      <div className="es-blob es-blob--purple" />
      <div className="es-blob es-blob--blue" />
      <div className="es-blob es-blob--cyan" />
      <div className="es-particles">
        {particles.map((p) => (
          <span
            key={p.id}
            className="es-particle"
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

function ExamHeader({ title, subject, difficulty, currentIndex, total }) {
  return (
    <header className="es-header">
      <div className="es-header__left">
        <div className="es-header__icon">
          <BookOpen size={20} />
        </div>
        <div>
          <h1 className="es-header__title">{title}</h1>
          <div className="es-badges">
            <span className="es-badge es-badge--subject">{subject}</span>
            <span className={`es-badge es-badge--difficulty es-badge--${difficulty.toLowerCase()}`}>
              <Gauge size={13} />
              {difficulty}
            </span>
          </div>
        </div>
      </div>
      <div className="es-header__question-count">
        Question <strong>{currentIndex + 1}</strong> of <strong>{total}</strong>
      </div>
    </header>
  );
}

function TimerCard({ secondsLeft, urgent }) {
  return (
    <div className={`es-timer-card ${urgent ? "es-timer-card--urgent" : ""}`}>
      {urgent ? <AlertTriangle size={18} className="es-timer-card__icon" /> : <Clock size={18} className="es-timer-card__icon" />}
      <div className="es-timer-card__body">
        <span className="es-timer-card__label">{urgent ? "Time almost up" : "Time remaining"}</span>
        <span className="es-timer-card__value">{formatTime(secondsLeft)}</span>
      </div>
    </div>
  );
}

function QuestionCard({ question, selectedOption, onSelect, questionKey }) {
  const handleKeyDown = (e, index) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect(index);
    }
  };

  return (
    <div className="es-question-card" key={questionKey}>
      <p className="es-question-card__eyebrow">{question.difficulty} difficulty</p>
      <h2 className="es-question-card__text">{question.question}</h2>

      <div className="es-options" role="radiogroup" aria-label="Answer options">
        {question.options.map((option, index) => {
          const isSelected = selectedOption === index;
          return (
            <button
              type="button"
              key={index}
              role="radio"
              aria-checked={isSelected}
              tabIndex={0}
              className={`es-option ${isSelected ? "es-option--selected" : ""}`}
              onClick={() => onSelect(index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
            >
              <span className="es-option__marker">
                {isSelected ? <CheckCircle2 size={20} /> : <Circle size={20} />}
              </span>
              <span className="es-option__text">{option}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}


function NavigationControls({ onPrev, onNext, onSubmit, isFirst, isLast }) {
  return (
    <div className="es-nav-controls">
      <button
        type="button"
        className="es-btn es-btn--ghost"
        onClick={onPrev}
        disabled={isFirst}
      >
        <ChevronLeft size={18} />
        Previous
      </button>

      {isLast ? (
        <button type="button" className="es-btn es-btn--submit" onClick={onSubmit}>
          <Send size={17} />
          Submit Exam
        </button>
      ) : (
        <button type="button" className="es-btn es-btn--primary" onClick={onNext}>
          Next
          <ChevronRight size={18} />
        </button>
      )}
    </div>
  );
}

function ProgressSection({ answeredCount, total }) {
  const percent = Math.round((answeredCount / total) * 100);
  return (
    <div className="es-progress">
      <div className="es-progress__labels">
        <span>{answeredCount} of {total} Questions Completed</span>
        <span>{percent}%</span>
      </div>
      <div className="es-progress__track">
        <div className="es-progress__fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

function SummarySidebar({
  answeredCount,
  remainingCount,
  secondsLeft,
  difficulty,
  total,
  currentIndex,
  answers,
  onJump,
}) {
  return (
    <aside className="es-sidebar">
      <div className="es-sidebar__card">
        <h3 className="es-sidebar__title">Exam Summary</h3>
        <ul className="es-summary-list">
          <li>
            <span>Answered</span>
            <strong className="es-summary-list__accent-cyan">{answeredCount}</strong>
          </li>
          <li>
            <span>Remaining</span>
            <strong>{remainingCount}</strong>
          </li>
          <li>
            <span>Time left</span>
            <strong>{formatTime(secondsLeft)}</strong>
          </li>
          <li>
            <span>Difficulty</span>
            <strong>{difficulty}</strong>
          </li>
        </ul>
      </div>

      <div className="es-sidebar__card">
        <h3 className="es-sidebar__title">
          <ListChecks size={16} />
          Quick Navigation
        </h3>
        <div className="es-question-grid">
          {Array.from({ length: total }, (_, i) => {
            const isAnswered = answers[i] !== undefined;
            const isCurrent = i === currentIndex;
            return (
              <button
                type="button"
                key={i}
                className={`es-grid-cell ${isAnswered ? "es-grid-cell--answered" : ""} ${
                  isCurrent ? "es-grid-cell--current" : ""
                }`}
                onClick={() => onJump(i)}
                aria-label={`Go to question ${i + 1}${isAnswered ? ", answered" : ", not answered"}`}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
        <div className="es-grid-legend">
          <span><i className="es-dot es-dot--answered" /> Answered</span>
          <span><i className="es-dot es-dot--current" /> Current</span>
          <span><i className="es-dot es-dot--pending" /> Pending</span>
        </div>
      </div>
    </aside>
  );
}

export default function ExamPage({ onSubmit } = {}) {
  const { subject } = useParams();
  const navigate = useNavigate();

  const subjectName = subject ? subject.charAt(0).toUpperCase() + subject.slice(1) : "Exam";

  const EXAM_META = {
    title: `${subjectName} Fundamentals Assessment`,
    subject: subjectName,
    difficulty: "Medium",
    durationMinutes: 15,
  };

  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(EXAM_META.durationMinutes * 60);
  const [submitted, setSubmitted] = useState(false);
  const [fadeKey, setFadeKey] = useState(0);

  const total = questions.length;
  const currentQuestion = questions[currentIndex];
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === total - 1;
  const answeredCount = Object.keys(answers).length;
  const remainingCount = total - answeredCount;
  const urgent = secondsLeft <= URGENT_THRESHOLD_SECONDS;

  useEffect(() => {
    if (submitted) return;
    if (secondsLeft <= 0) {
      handleSubmit();
      return;
    }
    const interval = setInterval(() => {
      setSecondsLeft((prev) => Math.max(prev - 1, 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [secondsLeft, submitted]);

  const goToIndex = useCallback((index) => {
    setCurrentIndex(index);
    setFadeKey((k) => k + 1);
  }, []);

  const handleSelect = (optionIndex) => {
    setAnswers((prev) => ({ ...prev, [currentIndex]: optionIndex }));
  };

  const handlePrev = () => {
    if (!isFirst) goToIndex(currentIndex - 1);
  };

  const handleNext = () => {
    if (!isLast) goToIndex(currentIndex + 1);
  };

  const handleSubmit = async () => {

      const submissionData = {
          subject,
          answers: Object.entries(answers).map(
              ([index, selectedAnswer]) => ({
                  questionId: questions[index].id,
                  selectedAnswer
              })
          )
      };

      const response = await fetch(
          "http://localhost:8080/api/exams/submit",
          {
              method: "POST",
              headers: {
                  "Content-Type": "application/json"
              },
              body: JSON.stringify(submissionData)
          }
      );

      if (!response.ok) {
          console.error("Exam submission failed:", response.status, await response.text());
          return;
      }

      const result = await response.json();

      navigate("/result", {
          state: result
      });
  };
  async function loadQuestions() {
        const response = await fetch(`http://localhost:8080/api/exams/${subject}/questions`);
        const data = await response.json();
        setQuestions(data);
    }
    useEffect(() => {
    loadQuestions();
    }, []);

    if (questions.length === 0) {
    return <Loadingscreen />;
    }

  if (submitted) {
    return (
      <div className="es-page">
        <AmbientBackground />
        <div className="es-submitted">
          <div className="es-submitted__card">
            <CheckCircle2 size={40} className="es-submitted__icon" />
            <h2>Exam Submitted</h2>
            <p>
              You answered {answeredCount} of {total} questions in{" "}
              {formatTime(EXAM_META.durationMinutes * 60 - secondsLeft)}.
            </p>
            <p className="es-submitted__note">
              Results and scoring will be available once backend evaluation is connected.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="es-page">
      <AmbientBackground />

      <div className="es-shell">
        <ExamHeader
          title={EXAM_META.title}
          subject={EXAM_META.subject}
          difficulty={EXAM_META.difficulty}
          currentIndex={currentIndex}
          total={total}
        />

        <div className="es-timer-slot">
          <TimerCard secondsLeft={secondsLeft} urgent={urgent} />
        </div>

        <div className="es-content">
          <main className="es-main">
            <QuestionCard
              questionKey={fadeKey}
              question={currentQuestion}
              selectedOption={answers[currentIndex]}
              onSelect={handleSelect}
            />

            <ProgressSection answeredCount={answeredCount} total={total} />

            <NavigationControls
              onPrev={handlePrev}
              onNext={handleNext}
              onSubmit={handleSubmit}
              isFirst={isFirst}
              isLast={isLast}
            />
          </main>

          <SummarySidebar
            answeredCount={answeredCount}
            remainingCount={remainingCount}
            secondsLeft={secondsLeft}
            difficulty={EXAM_META.difficulty}
            total={total}
            currentIndex={currentIndex}
            answers={answers}
            onJump={goToIndex}
          />
        </div>
      </div>
    </div>
  );
}