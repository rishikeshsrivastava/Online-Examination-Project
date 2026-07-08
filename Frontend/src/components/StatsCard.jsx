import { useState, useEffect, useRef } from 'react'
import {
  FileText,
  CheckCircle2,
  CalendarClock,
  Target,
  Trophy,
  CalendarCheck,
  TrendingUp,
  TrendingDown
} from 'lucide-react'

const iconMap = {
  FileText,
  CheckCircle2,
  CalendarClock,
  Target,
  Trophy,
  CalendarCheck
}

// Animated count-up that respects decimals and only starts once visible.
function useCountUp(target, duration = 1200) {
  const [value, setValue] = useState(0)
  const started = useRef(false)
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true
          const start = performance.now()
          const step = (now) => {
            const p = Math.min(1, (now - start) / duration)
            // easeOutExpo for a snappy premium feel
            const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p)
            setValue(target * eased)
            if (p < 1) requestAnimationFrame(step)
          }
          requestAnimationFrame(step)
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration])

  return [ref, value]
}

export default function StatsCard({ stat, index }) {
  const Icon = iconMap[stat.icon] || FileText
  const isDecimal = !Number.isInteger(stat.value)
  const [ref, value] = useCountUp(stat.value)
  const display = isDecimal ? value.toFixed(1) : Math.round(value)

  return (
    <div
      ref={ref}
      className={`stat-card glass card-lift stat-card--${stat.accent} fade-up`}
      style={{ animationDelay: `${index * 0.07}s` }}
    >
      <div className="stat-card__top">
        <span className={`stat-card__icon stat-card__icon--${stat.accent}`}>
          <Icon size={22} strokeWidth={2.2} />
        </span>
        <span className={`stat-card__trend ${stat.trendUp ? 'up' : 'down'}`}>
          {stat.trendUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          {stat.trend}
          {stat.suffix === '%' ? '%' : ''}
        </span>
      </div>

      <div className="stat-card__value">
        {stat.prefix || ''}
        {display}
        {stat.suffix || ''}
      </div>
      <div className="stat-card__label">{stat.label}</div>
      <div className="stat-card__caption">{stat.caption}</div>

      <div className="stat-card__sheen" />
    </div>
  )
}
