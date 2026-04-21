import { useEffect, useMemo, useState } from 'react';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/AuthContext';

const REQUIRED_UNITS = 3;

export function Events() {
  const { user, refreshContribution } = useAuth();
  const [events, setEvents] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [approveError, setApproveError] = useState('');
  const [approvingId, setApprovingId] = useState(null);

  const [form, setForm] = useState({ title: '', description: '', date: '' });
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState('');

  const canCreate = useMemo(() => {
    if (user?.role !== 'alumni') return false;
    return (user?.contributionUnits || 0) >= REQUIRED_UNITS;
  }, [user]);

  const load = async () => {
    setError('');
    setLoading(true);
    try {
      const data = await apiRequest('/api/events');
      setEvents(data.events || []);
    } catch (err) {
      setError(err.message || 'Failed to load events');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshContribution().catch(() => {});
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const create = async (e) => {
    e.preventDefault();
    setCreateError('');
    setCreating(true);
    try {
      await apiRequest('/api/events', { method: 'POST', body: form });
      setForm({ title: '', description: '', date: '' });
      await refreshContribution().catch(() => {});
      await load();
    } catch (err) {
      setCreateError(err.message || 'Failed to create event');
    } finally {
      setCreating(false);
    }
  };

  const approve = async (id) => {
    setApproveError('');
    setApprovingId(id);
    try {
      await apiRequest(`/api/events/${id}/approve`, { method: 'PATCH' });
      await load();
    } catch (err) {
      setApproveError(err.message || 'Failed to approve event');
    } finally {
      setApprovingId(null);
    }
  };

  return (
    <div className="row">
      <div className="col">
        <div className="card">
          <h2>Events</h2>
          <p className="muted">Alumni can host events only after meeting the contribution obligation.</p>
          {loading ? <p className="muted">Loading...</p> : null}
          {error ? <p className="error">{error}</p> : null}
          {!loading && !error && (
            <div style={{ display: 'grid', gap: 10, marginTop: 10 }}>
              {events.length ? (
                events.map((ev) => (
                  <div key={ev._id} className="card" style={{ padding: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                      <b>{ev.title}</b>
                      <span className="muted">{new Date(ev.date).toLocaleString()}</span>
                    </div>
                    <div className="muted" style={{ marginTop: 6 }}>
                      Hosted by: {ev.hostedBy?.name || 'Unknown'}{' '}
                      {ev.approvedByAdmin ? (
                        <span>(approved by admin)</span>
                      ) : (
                        <span>(pending admin approval)</span>
                      )}
                    </div>
                    <div style={{ marginTop: 8 }}>{ev.description}</div>
                    {user?.role === 'admin' && !ev.approvedByAdmin && (
                      <div style={{ marginTop: 10 }}>
                        <button
                          className="btn"
                          type="button"
                          disabled={approvingId === ev._id}
                          onClick={() => approve(ev._id)}
                        >
                          {approvingId === ev._id ? 'Approving...' : 'Approve event'}
                        </button>
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <p className="muted">No events yet.</p>
              )}
            </div>
          )}
          {approveError && <p className="error" style={{ marginTop: 8 }}>{approveError}</p>}
        </div>

        {user?.role === 'alumni' && (
          <div className="card" style={{ marginTop: 14 }}>
            <h3>Host Event (Alumni only)</h3>
            {!canCreate && (
              <div className="tooltip">
                Disabled: you need {REQUIRED_UNITS} contribution units (currently {user?.contributionUnits || 0}).
              </div>
            )}
            <form onSubmit={create} style={{ marginTop: 10, opacity: canCreate ? 1 : 0.6 }}>
              <div className="row">
                <div className="col">
                  <label>Title</label>
                  <input value={form.title} onChange={set('title')} disabled={!canCreate || creating} />
                </div>
                <div className="col">
                  <label>Date (ISO)</label>
                  <input
                    value={form.date}
                    onChange={set('date')}
                    placeholder="2026-02-03T12:00:00.000Z"
                    disabled={!canCreate || creating}
                  />
                </div>
              </div>
              <div style={{ marginTop: 10 }}>
                <label>Description</label>
                <textarea value={form.description} onChange={set('description')} rows={4} disabled={!canCreate || creating} />
              </div>
              {createError && <div className="error" style={{ marginTop: 10 }}>{createError}</div>}
              <div style={{ marginTop: 12 }}>
                <button className="btn" disabled={!canCreate || creating} title={!canCreate ? 'Contribution requirement not met' : ''}>
                  {creating ? 'Creating...' : 'Create Event'}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}


