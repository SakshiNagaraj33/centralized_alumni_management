import { useState } from 'react';
import { apiRequest } from '../api/client';

export function AlumniSearch() {
  const [skill, setSkill] = useState('');
  const [cgpa, setCgpa] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [results, setResults] = useState([]);

  const search = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const qs = new URLSearchParams();
      if (skill) qs.set('skill', skill);
      if (cgpa) qs.set('cgpa', cgpa);
      const data = await apiRequest(`/api/alumni/search?${qs.toString()}`);
      setResults(data.results || []);
    } catch (err) {
      setError(err.message || 'Search failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="row">
      <div className="col">
        <div className="card">
          <h2>Alumni Search</h2>
          <p className="muted">Search alumni by skill and CGPA threshold.</p>
          <form onSubmit={search} className="row" style={{ marginTop: 10 }}>
            <div className="col">
              <label>Skill</label>
              <input value={skill} onChange={(e) => setSkill(e.target.value)} placeholder="e.g., React" />
            </div>
            <div className="col">
              <label>Min CGPA</label>
              <input value={cgpa} onChange={(e) => setCgpa(e.target.value)} placeholder="e.g., 8.0" />
            </div>
            <div className="col" style={{ display: 'flex', alignItems: 'flex-end' }}>
              <button className="btn" disabled={loading}>
                {loading ? 'Searching...' : 'Search'}
              </button>
            </div>
          </form>
          {error && <div className="error" style={{ marginTop: 10 }}>{error}</div>}
        </div>

        <div className="card" style={{ marginTop: 14 }}>
          <h3>Results</h3>
          {results.length ? (
            <div style={{ display: 'grid', gap: 10, marginTop: 10 }}>
              {results.map((r) => (
                <div key={r._id} className="card" style={{ padding: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                    <b>{r.userId?.name || 'Unknown'}</b>
                    <span className="muted">CGPA: {r.cgpa ?? '—'}</span>
                  </div>
                  <div className="muted" style={{ marginTop: 6 }}>
                    {r.company ? `${r.company} • ` : ''}{r.jobRole || ''}
                  </div>
                  <div style={{ marginTop: 8 }}>
                    <b>Skills:</b> {(r.skills || []).join(', ') || '—'}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="muted">No results yet. Try searching.</p>
          )}
        </div>
      </div>
    </div>
  );
}


