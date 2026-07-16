import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  BookOpenCheck,
  ClipboardList,
  BarChart3,
  LineChart,
  Trophy,
  Award,
  User,
  Settings,
  LogOut,
  GraduationCap,
  ChevronLeft
} from 'lucide-react'

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/availableexams', label: 'Available Exams', icon: BookOpenCheck },
  { to: '/my-exams', label: 'My Exams', icon: ClipboardList },
  { to: '/results', label: 'Results', icon: BarChart3 },
  { to: '/analytics', label: 'Analytics', icon: LineChart },
  { to: '/leaderboard', label: 'Leaderboard', icon: Trophy },
  { to: '/certificates', label: 'Certificates', icon: Award },
  { to: '/profile', label: 'Profile', icon: User },
  { to: '/settings', label: 'Settings', icon: Settings }
]

export default function Sidebar({ collapsed, onToggle }) {
  return (
    <aside className={`sidebar glass ${collapsed ? 'sidebar--collapsed' : ''}`}>
      <div className="sidebar__brand">
        <div className="sidebar__logo">
          <GraduationCap size={22} strokeWidth={2.4} />
        </div>
        <span className="sidebar__brand-text">
          Exam<span className="sidebar__brand-accent">Sphere</span>
        </span>
        <button
          className="sidebar__collapse-btn"
          onClick={onToggle}
          aria-label="Toggle sidebar"
        >
          <ChevronLeft size={16} />
        </button>
      </div>

      <nav className="sidebar__nav">
        {navItems.map((item, i) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
              }
              style={{ animationDelay: `${0.05 * i + 0.1}s` }}
              title={item.label}
            >
              <span className="sidebar__icon">
                <Icon size={20} strokeWidth={2.1} />
              </span>
              <span className="sidebar__label">{item.label}</span>
              <span className="sidebar__active-dot" />
            </NavLink>
          )
        })}
      </nav>

      <div className="sidebar__footer">
        <button className="sidebar__link sidebar__logout" title="Logout">
          <span className="sidebar__icon">
            <LogOut size={20} strokeWidth={2.1} />
          </span>
          <span className="sidebar__label">Logout</span>
        </button>
      </div>
    </aside>
  )
}
