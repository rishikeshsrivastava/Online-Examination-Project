import { useState, useEffect } from 'react'
import Sidebar from '../components/Sidebar.jsx'
import Navbar from '../components/Navbar.jsx'
import WelcomeBanner from '../components/WelcomeBanner.jsx'
import StatsCard from '../components/StatsCard.jsx'
import PerformanceChart from '../components/PerformanceChart.jsx'
import UpcomingExams from '../components/UpcomingExams.jsx'
import RecentResults from '../components/RecentResults.jsx'
import Leaderboard from '../components/Leaderboard.jsx'
import AchievementPanel from '../components/AchievementPanel.jsx'
import QuickActions from '../components/QuickActions.jsx'
import NotificationsPanel from '../components/NotificationsPanel.jsx'
import CalendarWidget from '../components/CalendarWidget.jsx'
import { stats, notifications as initialNotifications } from '../data/dashboardData.js'
import '../styles/dashboard.css';


export default function Dashboard() {
  const [collapsed, setCollapsed] = useState(false)
  const [student, setStudent] = useState(null)
  const [notifications, setNotifications] = useState(initialNotifications)

  const markRead = (id) => setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  const markAllRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))

  async function getProfile() {
    const token = localStorage.getItem("token")

    const response = await fetch(
      "http://localhost:8080/api/users/profile",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )

    const data = await response.json()

    setStudent(data)
  }
  useEffect(() => {
    getProfile()
  }, [])
  useEffect(() => {
  if (!sessionStorage.getItem("dashboardAlertShown")) {
    alert(
      "🚧 ExamSphere AI is currently under development.\n\nThe dashboard statistics and analytics currently contain dummy data for demonstration purposes.\n\nPlease navigate to 'Available Exams' to explore the working features of the project."
    );

    sessionStorage.setItem("dashboardAlertShown", "true");
  }
  }, []);
  return (
    <div className={`app-shell ${collapsed ? 'app-shell--collapsed' : ''}`}>
      {/* Ambient animated background — floating gradients + particles */}
      <div className="bg-canvas">
        <div className="bg-blob bg-blob--1" />
        <div className="bg-blob bg-blob--2" />
        <div className="bg-blob bg-blob--3" />
        <div className="bg-particles">
          {Array.from({ length: 22 }).map((_, i) => (
            <span key={i} className={`particle particle--${(i % 4) + 1}`} style={particleStyle(i)} />
          ))}
        </div>
      </div>

      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />

      <div className="app-main">
        <Navbar
          student={student}
          onMenuClick={() => setCollapsed((c) => !c)}
          notifications={notifications}
          onMarkAllRead={markAllRead}
          onMarkRead={markRead}
        />

        <main className="dashboard-content">
          <WelcomeBanner student={student} />

          <div className="stats-grid">
            {stats.map((stat, i) => (
              <StatsCard key={stat.id} stat={stat} index={i} />
            ))}
          </div>

          <div className="grid-2col">
            <PerformanceChart />
            <QuickActions />
          </div>

          <div className="grid-2col grid-2col--wide-left">
            <UpcomingExams />
            <CalendarWidget />
          </div>

          <div className="grid-2col">
            <RecentResults />
            <Leaderboard />
          </div>

          <div className="grid-2col grid-2col--wide-left">
            <AchievementPanel />
            <NotificationsPanel
              notifications={notifications}
              onMarkRead={markRead}
              onMarkAllRead={markAllRead}
            />
          </div>

          <footer className="dashboard-footer">
            <span>© 2026 ExamSphere · Crafted for excellence</span>
            <span>v1.0 · Premium Edition</span>
          </footer>
        </main>
      </div>
    </div>
  )
}

// Deterministic scatter for particles (no Math.random at module scope needed;
// values are stable per index so layout doesn't jump between renders).
function particleStyle(i) {
  const left = (i * 37) % 100
  const top = (i * 53) % 100
  const delay = (i % 8) * 0.9
  const duration = 14 + (i % 6) * 3
  return {
    left: `${left}%`,
    top: `${top}%`,
    animationDelay: `${delay}s`,
    animationDuration: `${duration}s`
  }
}
