import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const REQUIRED_UNITS = 3;

export function Dashboard() {
  const { user, refreshContribution } = useAuth();

  useEffect(() => {
    refreshContribution().catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const contribution = useMemo(() => {
    const units = user?.contributionUnits || 0;
    const done = Math.min(units, REQUIRED_UNITS);
    const pct = Math.round((done / REQUIRED_UNITS) * 100);
    return { units, done, pct, ok: units >= REQUIRED_UNITS };
  }, [user]);

  const title = user?.role === 'admin' ? 'Admin Dashboard' : user?.role === 'alumni' ? 'Alumni Dashboard' : 'Student Dashboard';

  return (
    <div className="row">
      <div className="col">
        <div className="card">
          <div className="pageTitle">
            <div>
              <h2>{title}</h2>
              <p className="muted" style={{ margin: '6px 0 0' }}>
                Signed in as <b>{user?.name}</b> ({user?.role})
              </p>
            </div>
            {user?.role === 'alumni' ? (
              <span className="badge">Obligation model • 3 units required</span>
            ) : (
              <span className="badge">Role-based access</span>
            )}
          </div>

          {user?.role === 'alumni' && (
            <div className="progressWrap">
              <div>
                <b>
                  You have completed {contribution.done}/{REQUIRED_UNITS} required contributions
                </b>
              </div>
              <div className="progressBar" style={{ marginTop: 8 }}>
                <div className="progressFill" style={{ width: `${contribution.pct}%` }} />
              </div>
              {!contribution.ok && (
                <div className="tooltip">
                  Advanced features are locked until you reach {REQUIRED_UNITS} contribution units.
                </div>
              )}
            </div>
          )}
        </div>

        <div style={{ marginTop: 14 }} className="card">
          <div className="cardHeader">
            <h3>Quick Actions</h3>
            <span className="badge">Clean Architecture • MVC</span>
          </div>

          <div className="statGrid" style={{ marginTop: 10 }}>
            <div className="stat">
              <div className="statLabel">Your role</div>
              <div className="statValue">{user?.role}</div>
            </div>
            <div className="stat">
              <div className="statLabel">Contribution units</div>
              <div className="statValue">{user?.contributionUnits || 0}</div>
            </div>
            <div className="stat">
              <div className="statLabel">Advanced access</div>
              <div className="statValue">
                {user?.role === 'alumni' ? (contribution.ok ? 'Unlocked' : 'Locked') : '—'}
              </div>
            </div>
          </div>

          <div className="divider" />

          <div className="row" style={{ marginTop: 10 }}>
            <Link className="btn secondary" to="/events" style={{ textAlign: 'center' }}>
              View Events
            </Link>

            {user?.role === 'alumni' && (
              <Link
                className="btn"
                to="/events"
                style={{ textAlign: 'center', pointerEvents: contribution.ok ? 'auto' : 'none', opacity: contribution.ok ? 1 : 0.55 }}
                title={contribution.ok ? 'Create Event' : 'Contribution requirement not met'}
              >
                Host Workshop / Create Event (requires {REQUIRED_UNITS})
              </Link>
            )}

            {user?.role === 'alumni' && (
              <Link className="btn secondary" to="/contribution-status" style={{ textAlign: 'center' }}>
                Contribution Status
              </Link>
            )}

            <Link className="btn secondary" to="/chat" style={{ textAlign: 'center' }}>
              Chat (stub)
            </Link>

            <Link className="btn secondary" to="/alumni-search" style={{ textAlign: 'center' }}>
              Alumni Search
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}


