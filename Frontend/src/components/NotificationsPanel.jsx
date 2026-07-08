import { Bell, CheckCheck, CalendarDays, Trophy, FileText, MessageSquare, Cpu } from 'lucide-react'
import { progressTrackers } from '../data/dashboardData.js'

const typeIcon = {
  exam: CalendarDays,
  result: FileText,
  achievement: Trophy,
  system: Cpu,
  message: MessageSquare
}

export default function NotificationsPanel({ notifications, onMarkRead, onMarkAllRead }) {
  const unread = notifications.filter((n) => !n.read).length

  return (
    <section className="panel glass fade-up">
      <div className="panel__header">
        <div>
          <h2 className="section-title">
            Notifications
            {unread > 0 && <span className="notif-count">{unread}</span>}
          </h2>
          <p className="section-sub">Stay on top of everything</p>
        </div>
        <button className="panel__view-all" onClick={onMarkAllRead}>
          <CheckCheck size={15} /> Mark all
        </button>
      </div>

      <div className="notif-panel-list">
        {notifications.map((n) => {
          const Icon = typeIcon[n.type] || Bell
          return (
            <button
              key={n.id}
              className={`notif-panel-item ${n.read ? '' : 'notif-panel-item--unread'}`}
              onClick={() => onMarkRead(n.id)}
            >
              <span className={`notif-panel-item__icon notif-panel-item__icon--${n.type}`}>
                <Icon size={16} />
              </span>
              <span className="notif-panel-item__body">
                <span className="notif-panel-item__title">{n.title}</span>
                <span className="notif-panel-item__msg">{n.message}</span>
              </span>
              <span className="notif-panel-item__time">{n.time}</span>
            </button>
          )
        })}
      </div>

      {/* Progress Tracker — animated bars */}
      <div className="progress-tracker">
        <h3 className="progress-tracker__title">Progress Tracker</h3>
        {progressTrackers.map((p) => (
          <div className="progress-item" key={p.id}>
            <div className="progress-item__top">
              <span>{p.label}</span>
              <span className="progress-item__value">{p.value}%</span>
            </div>
            <div className="progress-item__track">
              <div
                className={`progress-item__fill progress-item__fill--${p.color}`}
                style={{ width: `${p.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
