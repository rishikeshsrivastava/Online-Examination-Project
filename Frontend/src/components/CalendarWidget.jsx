import { useState } from 'react'
import { ChevronLeft, ChevronRight, Dot } from 'lucide-react'
import { calendarEvents } from '../data/dashboardData.js'

const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
]
const dayLabels = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

const legend = [
  { type: 'exam', label: 'Exam' },
  { type: 'deadline', label: 'Deadline' },
  { type: 'notice', label: 'Notice' }
]

export default function CalendarWidget() {
  const now = new Date()
  const [viewDate, setViewDate] = useState(new Date(now.getFullYear(), now.getMonth(), 1))

  const year = viewDate.getFullYear()
  const month = viewDate.getMonth()
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const todayDate =
    now.getFullYear() === year && now.getMonth() === month ? now.getDate() : -1

  const eventsByDay = calendarEvents.reduce((acc, e) => {
    ;(acc[e.day] = acc[e.day] || []).push(e)
    return acc
  }, {})

  const cells = []
  for (let i = 0; i < firstDay; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(d)

  function changeMonth(delta) {
    setViewDate(new Date(year, month + delta, 1))
  }

  const upcoming = [...calendarEvents].sort((a, b) => a.day - b.day).slice(0, 3)

  return (
    <section className="panel glass fade-up">
      <div className="panel__header">
        <div>
          <h2 className="section-title">Calendar</h2>
          <p className="section-sub">Exams · deadlines · notices</p>
        </div>
        <div className="calendar__nav">
          <button onClick={() => changeMonth(-1)} aria-label="Previous month">
            <ChevronLeft size={16} />
          </button>
          <span>{monthNames[month]} {year}</span>
          <button onClick={() => changeMonth(1)} aria-label="Next month">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div className="calendar">
        <div className="calendar__weekdays">
          {dayLabels.map((d, i) => (
            <span key={i}>{d}</span>
          ))}
        </div>
        <div className="calendar__grid">
          {cells.map((d, i) => {
            if (d === null) return <span key={i} className="calendar__cell calendar__cell--empty" />
            const events = eventsByDay[d]
            const isToday = d === todayDate
            return (
              <span
                key={i}
                className={`calendar__cell ${isToday ? 'calendar__cell--today' : ''} ${
                  events ? 'calendar__cell--event' : ''
                }`}
                title={events ? events.map((e) => e.label).join(', ') : ''}
              >
                {d}
                {events && (
                  <span className="calendar__dots">
                    {events.slice(0, 3).map((e, j) => (
                      <span key={j} className={`calendar__dot calendar__dot--${e.type}`} />
                    ))}
                  </span>
                )}
              </span>
            )
          })}
        </div>

        <div className="calendar__legend">
          {legend.map((l) => (
            <span key={l.type} className="calendar__legend-item">
              <span className={`calendar__dot calendar__dot--${l.type}`} /> {l.label}
            </span>
          ))}
        </div>

        <div className="calendar__upcoming">
          {upcoming.map((e, i) => (
            <div key={i} className="calendar__event-row">
              <span className={`calendar__event-tag calendar__event-tag--${e.type}`}>
                {monthNames[month].slice(0, 3)} {e.day}
              </span>
              <span className="calendar__event-label">{e.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
