import { useState, useEffect } from 'react'
import { PlayCircle, BarChart3, Quote, Sparkles } from 'lucide-react'
import {motivationalQuotes, getNextExamDate } from '../data/dashboardData.js'

function getRemaining(target) {
  const diff = Math.max(0, target.getTime() - Date.now())
  const days = Math.floor(diff / 86400000)
  const hours = Math.floor((diff % 86400000) / 3600000)
  const mins = Math.floor((diff % 3600000) / 60000)
  const secs = Math.floor((diff % 60000) / 1000)
  return { days, hours, mins, secs }
}

export default function WelcomeBanner({ student }) {
  const [target] = useState(() => getNextExamDate())
  const [time, setTime] = useState(() => getRemaining(target))
  // Pick a quote once per mount so it feels fresh without re-rendering churn.
  const [quote] = useState(
    () => motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]
  )

  useEffect(() => {
    const id = setInterval(() => setTime(getRemaining(target)), 1000)
    return () => clearInterval(id)
  }, [target])

  const units = [
    { label: 'Days', value: time.days },
    { label: 'Hours', value: time.hours },
    { label: 'Mins', value: time.mins },
    { label: 'Secs', value: time.secs }
  ]

  return (
    <section className="welcome glass fade-up">
      <div className="welcome__glow welcome__glow--1" />
      <div className="welcome__glow welcome__glow--2" />

      <div className="welcome__content">
        <span className="welcome__badge">
          <Sparkles size={14} /> Ready to learn today
        </span>
        <h1 className="welcome__title">
          Welcome back, <span className="welcome__name">{student?.username}</span> 👋
        </h1>
        <p className="welcome__quote">
          <Quote size={16} className="welcome__quote-icon" />
          {quote}
        </p>

        <div className="welcome__actions">
          <button className="btn btn--primary ripple">
            <PlayCircle size={18} /> Quick Start Exam
          </button>
          <button className="btn btn--ghost ripple">
            <BarChart3 size={18} /> View Results
          </button>
        </div>
      </div>

      <div className="welcome__countdown">
        <span className="welcome__countdown-label">Next exam starts in</span>
        <div className="welcome__timer">
          {units.map((u, i) => (
            <div className="timer-unit" key={u.label}>
              <span className="timer-unit__value">
                {String(u.value).padStart(2, '0')}
              </span>
              <span className="timer-unit__label">{u.label}</span>
              {i < units.length - 1 && <span className="timer-unit__sep">:</span>}
            </div>
          ))}
        </div>
        <span className="welcome__countdown-exam">Data Structures &amp; Algorithms · CS301</span>
      </div>
    </section>
  )
}
