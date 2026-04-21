import { useEffect, useState } from 'react';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/AuthContext';

const REQUIRED_UNITS = 3;

export function ContributionStatus() {
  const { user, refreshContribution } = useAuth();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setError('');
    setLoading(true);
    try {
      const res = await apiRequest('/api/contribution/me');
      setData(res);
      await refreshContribution().catch(() => {});
    } catch (err) {
      setError(err.message || 'Failed to load contributions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const units = user?.contributionUnits || 0;
  const done = Math.min(units, REQUIRED_UNITS);
  const pct = Math.round((done / REQUIRED_UNITS) * 100);

  return (
    <div className="row">
      <div className="col">
        <div className="card">
          <h2>Contribution Status</h2>
          <p className="muted">Minimum {REQUIRED_UNITS} units unlock advanced alumni features.</p>

          <div className="progressWrap">
            <div>
              <b>
                You have completed {done}/{REQUIRED_UNITS} required contributions
              </b>
            </div>
            <div className="progressBar" style={{ marginTop: 8 }}>
              <div className="progressFill" style={{ width: `${pct}%` }} />
            </div>
          </div>

          <div style={{ marginTop: 12 }} className="row">
            <button className="btn" onClick={load} disabled={loading}>
              {loading ? 'Refreshing...' : 'Refresh'}
            </button>
          </div>

          {error && <div className="error" style={{ marginTop: 10 }}>{error}</div>}

          {!loading && data && (
            <div style={{ marginTop: 14 }}>
              <h3>My Contributions</h3>
              {data.contributions?.length ? (
                <div style={{ display: 'grid', gap: 10, marginTop: 10 }}>
                  {data.contributions.map((c) => (
                    <div key={c._id} className="card" style={{ padding: 12 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                        <b>{c.type}</b>
                        <span className="muted">{new Date(c.createdAt).toLocaleString()}</span>
                      </div>
                      <div className="muted" style={{ marginTop: 6 }}>
                        Units awarded: {c.unitsAwarded}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="muted">No contributions recorded yet (Admin must verify).</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


