import { Crown, ChevronUp, ChevronDown, Minus } from 'lucide-react'
import { leaderboard } from '../data/dashboardData.js'

function Movement({ value }) {
  if (value > 0)
    return <span className="move move--up"><ChevronUp size={13} /> {value}</span>
  if (value < 0)
    return <span className="move move--down"><ChevronDown size={13} /> {Math.abs(value)}</span>
  return <span className="move move--flat"><Minus size={13} /></span>
}

const medalClass = { 1: 'rank-medal--gold', 2: 'rank-medal--silver', 3: 'rank-medal--bronze' }

export default function Leaderboard() {
  return (
    <section className="panel glass fade-up">
      <div className="panel__header">
        <div>
          <h2 className="section-title">Leaderboard</h2>
          <p className="section-sub">Top performers this month</p>
        </div>
        <span className="leaderboard__season">Season 3</span>
      </div>

      <div className="leaderboard">
        {leaderboard.map((s) => (
          <div
            key={s.id}
            className={`leaderboard-row ${s.isCurrentUser ? 'leaderboard-row--me' : ''}`}
          >
            <span className={`rank-medal ${medalClass[s.rank] || ''}`}>
              {s.rank <= 3 ? <Crown size={14} /> : s.rank}
            </span>
            <span className="leaderboard-row__avatar">{s.avatar}</span>
            <span className="leaderboard-row__name">
              {s.name}
              {s.isCurrentUser && <span className="you-tag">You</span>}
            </span>
            <span className="leaderboard-row__score">{s.score}%</span>
            <Movement value={s.movement} />
          </div>
        ))}
      </div>
    </section>
  )
}
