import { useState } from 'react'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts'
import { Activity, BarChart2, TrendingUp, PieChart as PieIcon } from 'lucide-react'
import {
  weeklyPerformance,
  subjectScores,
  monthlyGrowth,
  completionData
} from '../data/dashboardData.js'

const tabs = [
  { id: 'weekly', label: 'Weekly Trend', icon: Activity },
  { id: 'subject', label: 'Subject Scores', icon: BarChart2 },
  { id: 'monthly', label: 'Monthly Growth', icon: TrendingUp },
  { id: 'completion', label: 'Completion', icon: PieIcon }
]

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null
  return (
    <div className="chart-tooltip glass">
      {label && <div className="chart-tooltip__label">{label}</div>}
      {payload.map((p, i) => (
        <div className="chart-tooltip__row" key={i}>
          <span className="chart-tooltip__dot" style={{ background: p.color || p.fill }} />
          <span className="chart-tooltip__name">{p.name}</span>
          <span className="chart-tooltip__value">{p.value}%</span>
        </div>
      ))}
    </div>
  )
}

export default function PerformanceChart() {
  const [active, setActive] = useState('weekly')

  return (
    <section className="chart-panel glass fade-up">
      <div className="chart-panel__header">
        <div>
          <h2 className="section-title">Performance Analytics</h2>
          <p className="section-sub">Track your progress across every dimension</p>
        </div>
        <div className="chart-tabs">
          {tabs.map((t) => {
            const Icon = t.icon
            return (
              <button
                key={t.id}
                className={`chart-tab ${active === t.id ? 'chart-tab--active' : ''}`}
                onClick={() => setActive(t.id)}
              >
                <Icon size={15} />
                <span>{t.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="chart-panel__body">
        {active === 'weekly' && (
          <ResponsiveContainer width="100%" height={320}>
            <AreaChart data={weeklyPerformance} margin={{ top: 10, right: 10, left: -18, bottom: 0 }}>
              <defs>
                <linearGradient id="gScore" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1A56C4" stopOpacity={0.45} />
                  <stop offset="95%" stopColor="#1A56C4" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gAvg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F47C20" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#F47C20" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="4 4" stroke="rgba(26,86,196,0.08)" vertical={false} />
              <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: '#7a8296', fontSize: 12 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: '#7a8296', fontSize: 12 }} domain={[40, 100]} />
              <Tooltip content={<ChartTooltip />} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
              <Area type="monotone" dataKey="score" name="Your Score" stroke="#1A56C4" strokeWidth={3} fill="url(#gScore)" animationDuration={1100} />
              <Area type="monotone" dataKey="average" name="Class Avg" stroke="#F47C20" strokeWidth={2.5} fill="url(#gAvg)" animationDuration={1300} />
            </AreaChart>
          </ResponsiveContainer>
        )}

        {active === 'subject' && (
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={subjectScores} margin={{ top: 10, right: 10, left: -18, bottom: 0 }}>
              <defs>
                <linearGradient id="gBar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1A56C4" />
                  <stop offset="100%" stopColor="#4f8cf0" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="4 4" stroke="rgba(26,86,196,0.08)" vertical={false} />
              <XAxis dataKey="subject" tickLine={false} axisLine={false} tick={{ fill: '#7a8296', fontSize: 12 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: '#7a8296', fontSize: 12 }} domain={[0, 100]} />
              <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgba(26,86,196,0.05)' }} />
              <Bar dataKey="score" name="Score" fill="url(#gBar)" radius={[10, 10, 0, 0]} maxBarSize={46} animationDuration={1100} />
            </BarChart>
          </ResponsiveContainer>
        )}

        {active === 'monthly' && (
          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={monthlyGrowth} margin={{ top: 10, right: 10, left: -18, bottom: 0 }}>
              <CartesianGrid strokeDasharray="4 4" stroke="rgba(26,86,196,0.08)" vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: '#7a8296', fontSize: 12 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: '#7a8296', fontSize: 12 }} domain={[60, 100]} />
              <Tooltip content={<ChartTooltip />} />
              <Line
                type="monotone"
                dataKey="score"
                name="Avg Score"
                stroke="#E8231A"
                strokeWidth={3}
                dot={{ r: 5, fill: '#E8231A', strokeWidth: 2, stroke: '#fff' }}
                activeDot={{ r: 7 }}
                animationDuration={1300}
              />
            </LineChart>
          </ResponsiveContainer>
        )}

        {active === 'completion' && (
          <div className="completion-wrap">
            <ResponsiveContainer width="100%" height={320}>
              <PieChart>
                <Pie
                  data={completionData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={70}
                  outerRadius={110}
                  paddingAngle={4}
                  animationDuration={1100}
                >
                  {completionData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} stroke="transparent" />
                  ))}
                </Pie>
                <Tooltip
                  content={({ active, payload }) =>
                    active && payload && payload.length ? (
                      <div className="chart-tooltip glass">
                        <div className="chart-tooltip__row">
                          <span className="chart-tooltip__dot" style={{ background: payload[0].payload.color }} />
                          <span className="chart-tooltip__name">{payload[0].name}</span>
                          <span className="chart-tooltip__value">{payload[0].value}</span>
                        </div>
                      </div>
                    ) : null
                  }
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="completion-center">
              <span className="completion-center__value">75%</span>
              <span className="completion-center__label">Completed</span>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
