import { useState, useEffect, useRef } from 'react'
import {
  Search,
  Bell,
  ChevronDown,
  Menu,
  Sun,
  Moon,
  Sunrise,
  Settings,
  User,
  LogOut,
  Check
} from 'lucide-react'
import { student } from '../data/dashboardData.js'

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return { text: 'Good morning', Icon: Sunrise }
  if (h < 17) return { text: 'Good afternoon', Icon: Sun }
  return { text: 'Good evening', Icon: Moon }
}

export default function Navbar({student, onMenuClick, notifications, onMarkAllRead, onMarkRead }) {
  const [showNotif, setShowNotif] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const notifRef = useRef(null)
  const profileRef = useRef(null)

  const unread = notifications.filter((n) => !n.read).length
  const { text: greeting, Icon: GreetIcon } = getGreeting()

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric'
  })

  // Close dropdowns on outside click.
  useEffect(() => {
    function handleClick(e) {
      if (notifRef.current && !notifRef.current.contains(e.target)) setShowNotif(false)
      if (profileRef.current && !profileRef.current.contains(e.target)) setShowProfile(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  return (
    <header className="navbar glass">
      <div className="navbar__left">
        <button className="navbar__menu-btn" onClick={onMenuClick} aria-label="Toggle menu">
          <Menu size={20} />
        </button>
        <div className="navbar__greeting">
          <div className="navbar__greeting-row">
            <GreetIcon size={16} className="navbar__greeting-icon" />
            <span>{greeting}, {student?.username}</span>
          </div>
          <span className="navbar__date">{today}</span>
        </div>
      </div>

      <div className="navbar__search">
        <Search size={18} className="navbar__search-icon" />
        <input type="text" placeholder="Search exams, subjects, results…" />
        <kbd className="navbar__kbd">⌘K</kbd>
      </div>

      <div className="navbar__right">
        {/* Notifications */}
        <div className="navbar__notif" ref={notifRef}>
          <button
            className="navbar__icon-btn"
            onClick={() => setShowNotif((s) => !s)}
            aria-label="Notifications"
          >
            <Bell size={20} />
            {unread > 0 && <span className="navbar__badge">{unread}</span>}
          </button>

          {showNotif && (
            <div className="dropdown dropdown--notif glass pop-in">
              <div className="dropdown__header">
                <span>Notifications</span>
                <button className="dropdown__link" onClick={onMarkAllRead}>
                  Mark all read
                </button>
              </div>
              <div className="dropdown__body">
                {notifications.slice(0, 5).map((n) => (
                  <button
                    key={n.id}
                    className={`notif-row ${n.read ? '' : 'notif-row--unread'}`}
                    onClick={() => onMarkRead(n.id)}
                  >
                    <span className={`notif-row__dot notif-row__dot--${n.type}`} />
                    <span className="notif-row__content">
                      <span className="notif-row__title">{n.title}</span>
                      <span className="notif-row__msg">{n.message}</span>
                      <span className="notif-row__time">{n.time}</span>
                    </span>
                    {!n.read && <Check size={14} className="notif-row__check" />}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="navbar__profile" ref={profileRef}>
          <button
            className="navbar__profile-btn"
            onClick={() => setShowProfile((s) => !s)}
          >
            <img
              src="https://ui-avatars.com/api/?name=User"
              alt="Profile"
              className="navbar__avatar"
            />
            <span className="navbar__profile-name">{student?.username}</span>
            <ChevronDown size={16} className="navbar__chevron" />
          </button>

          {showProfile && (
            <div className="dropdown dropdown--profile glass pop-in">
              <div className="dropdown__profile-head">
                <img src={student.avatar} alt={student.name} />
                <div>
                  <strong>{student?.username}</strong>
                  <span>{student?.email}</span>
                </div>
              </div>
              <div className="dropdown__menu">
                <button className="dropdown__item"><User size={16} /> My Profile</button>
                <button className="dropdown__item"><Settings size={16} /> Settings</button>
                <button className="dropdown__item dropdown__item--danger">
                  <LogOut size={16} /> Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
