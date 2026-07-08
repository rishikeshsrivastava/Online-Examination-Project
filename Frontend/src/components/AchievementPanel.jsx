import { Crown, CalendarCheck, Zap, Flame, Medal, Star, Lock } from 'lucide-react'
import { achievements } from '../data/dashboardData.js'

const iconMap = { Crown, CalendarCheck, Zap, Flame, Medal, Star }

export default function AchievementPanel() {
  return (
    <section className="panel glass fade-up">
      <div className="panel__header">
        <div>
          <h2 className="section-title">Achievements</h2>
          <p className="section-sub">Badges you've earned</p>
        </div>
        <span className="achievement__count">
          {achievements.filter((a) => a.unlocked).length}/{achievements.length}
        </span>
      </div>

      <div className="achievement-grid">
        {achievements.map((a) => {
          const Icon = iconMap[a.icon] || Star
          return (
            <div
              key={a.id}
              className={`achievement-card card-lift achievement-card--${a.color} ${
                a.unlocked ? '' : 'achievement-card--locked'
              }`}
              title={a.desc}
            >
              <div className={`achievement-card__icon achievement-card__icon--${a.color}`}>
                {a.unlocked ? <Icon size={22} strokeWidth={2.2} /> : <Lock size={20} />}
              </div>
              <div className="achievement-card__title">{a.title}</div>
              <div className="achievement-card__desc">{a.desc}</div>
              {!a.unlocked && a.progress != null && (
                <div className="achievement-card__progress">
                  <div className="achievement-card__progress-bar">
                    <div
                      className="achievement-card__progress-fill"
                      style={{ width: `${a.progress}%` }}
                    />
                  </div>
                  <span>{a.progress}%</span>
                </div>
              )}
              {a.unlocked && <span className="achievement-card__unlocked">Unlocked</span>}
            </div>
          )
        })}
      </div>
    </section>
  )
}
