import {
  PlayCircle,
  Ticket,
  BarChart3,
  Award,
  UserCog,
  MessageSquare
} from 'lucide-react'
import { quickActions } from '../data/dashboardData.js'

const iconMap = {
  PlayCircle,
  Ticket,
  BarChart3,
  Award,
  UserCog,
  MessageSquare
}

export default function QuickActions() {
  return (
    <section className="panel glass fade-up">
      <div className="panel__header">
        <div>
          <h2 className="section-title">Quick Actions</h2>
          <p className="section-sub">Everything one tap away</p>
        </div>
      </div>

      <div className="quick-grid">
        {quickActions.map((a) => {
          const Icon = iconMap[a.icon] || PlayCircle
          return (
            <button key={a.id} className={`quick-action ripple quick-action--${a.color}`}>
              <span className={`quick-action__icon quick-action__icon--${a.color}`}>
                <Icon size={22} strokeWidth={2.1} />
              </span>
              <span className="quick-action__label">{a.label}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
