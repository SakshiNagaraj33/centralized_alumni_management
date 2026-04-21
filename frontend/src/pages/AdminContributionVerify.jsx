import { useState } from 'react';
import { apiRequest } from '../api/client';

export function AdminContributionVerify() {
  const [form, setForm] = useState({ alumniId: '', type: 'resume_review', unitsAwarded: 1 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setStatus('');
    setLoading(true);
    try {
      const payload = { ...form, unitsAwarded: Number(form.unitsAwarded) };
      const res = await apiRequest('/api/contribution', { method: 'POST', body: payload });
      setStatus(`Recorded. Alumni units now: ${res.alumniUnits}`);
    } catch (err) {
      setError(err.message || 'Failed to record');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="row">
      <div className="col">
        <div className="card">
          <h2>Admin: Verify Contribution</h2>
          <p className="muted">Admin records contribution units for an alumni user.</p>
          <form onSubmit={submit} style={{ marginTop: 10 }}>
            <div className="row">
              <div className="col">
                <label>Alumni ID</label>
                <input value={form.alumniId} onChange={set('alumniId')} placeholder="Mongo ObjectId" />
              </div>
              <div className="col">
                <label>Type</label>
                <select value={form.type} onChange={set('type')}>
                  <option value="resume_review">resume_review</option>
                  <option value="mock_interview">mock_interview</option>
                  <option value="workshop">workshop</option>
                </select>
              </div>
              <div className="col">
                <label>Units Awarded</label>
                <input value={form.unitsAwarded} onChange={set('unitsAwarded')} />
              </div>
            </div>
            {error && <div className="error" style={{ marginTop: 10 }}>{error}</div>}
            {status && <div className="muted" style={{ marginTop: 10 }}><b>{status}</b></div>}
            <div style={{ marginTop: 12 }}>
              <button className="btn" disabled={loading}>
                {loading ? 'Saving...' : 'Record'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}


