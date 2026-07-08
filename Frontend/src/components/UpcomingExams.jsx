import { Calendar, Clock, Lock, Play, FileQuestion } from 'lucide-react'
import { upcomingExams } from '../data/dashboardData.js'

const difficultyClass = {
  Easy: 'diff--easy',
  Medium: 'diff--medium',
  Hard: 'diff--hard'
}

export default function UpcomingExams() {
  return (
    <section className="panel glass fade-up">
      <div className="panel__header">
        <div>
          <h2 className="section-title">Upcoming Exams</h2>
          <p className="section-sub">Scheduled assessments this month</p>
        </div>
        <button className="panel__view-all">View all</button>
      </div>

      <div className="exam-list">
        {upcomingExams.map((exam) => (
          <div
            key={exam.id}
            className={`exam-card card-lift ${exam.locked ? 'exam-card--locked' : ''}`}
          >
            <div className="exam-card__left">
              <div className={`exam-card__badge ${difficultyClass[exam.difficulty]}`}>
                {exam.code}
              </div>
              <div className="exam-card__info">
                <h3 className="exam-card__title">{exam.subject}</h3>
                <div className="exam-card__meta">
                  <span><Calendar size={13} /> {exam.date} · {exam.time}</span>
                  <span><Clock size={13} /> {exam.duration}</span>
                  <span><FileQuestion size={13} /> {exam.questions} Qs</span>
                </div>
              </div>
            </div>

            <div className="exam-card__right">
              <span className={`diff-pill ${difficultyClass[exam.difficulty]}`}>
                {exam.difficulty}
              </span>
              {exam.locked ? (
                <button className="btn btn--locked" disabled>
                  <Lock size={15} /> Locked
                </button>
              ) : (
                <button className="btn btn--start ripple">
                  <Play size={15} /> Start
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
