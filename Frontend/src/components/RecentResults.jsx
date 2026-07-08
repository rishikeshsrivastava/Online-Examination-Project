import { CheckCircle2, XCircle, TrendingUp } from 'lucide-react'
import { recentResults } from '../data/dashboardData.js'

export default function RecentResults() {
  return (
    <section className="panel glass fade-up">
      <div className="panel__header">
        <div>
          <h2 className="section-title">Recent Results</h2>
          <p className="section-sub">Your latest exam performance</p>
        </div>
        <button className="panel__view-all">View all</button>
      </div>

      <div className="results-table">
        <div className="results-table__head">
          <span>Subject</span>
          <span>Marks</span>
          <span>Percentage</span>
          <span>Rank</span>
          <span>Status</span>
        </div>

        {recentResults.map((r) => (
          <div className="results-row" key={r.id}>
            <div className="results-row__subject">
              <span className="results-row__code">{r.code}</span>
              <span className="results-row__name">{r.subject}</span>
            </div>

            <div className="results-row__marks">
              {r.marks}<span className="results-row__total">/{r.total}</span>
            </div>

            <div className="results-row__pct">
              <div className="results-row__bar">
                <div
                  className={`results-row__fill ${r.status === 'Fail' ? 'results-row__fill--fail' : ''}`}
                  style={{ width: `${r.percentage}%` }}
                />
              </div>
              <span>{r.percentage}%</span>
            </div>

            <div className="results-row__rank">
              <TrendingUp size={13} /> #{r.rank}
            </div>

            <div>
              <span className={`status-badge ${r.status === 'Pass' ? 'status-badge--pass' : 'status-badge--fail'}`}>
                {r.status === 'Pass' ? <CheckCircle2 size={13} /> : <XCircle size={13} />}
                {r.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
