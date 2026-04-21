import { useState } from 'react';
import { apiRequest } from '../api/client';

export function Chat() {
  const [toUserId, setToUserId] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const send = async (e) => {
    e.preventDefault();
    setError('');
    setStatus('');
    setLoading(true);
    try {
      const res = await apiRequest('/api/chat/message', { method: 'POST', body: { toUserId, message } });
      setStatus(res.message || 'Sent');
      setMessage('');
    } catch (err) {
      setError(err.message || 'Failed to send');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="row">
      <div className="col">
        <div className="card">
          <h2>Chat (Stub)</h2>
          <p className="muted">This is a stub endpoint as required. It accepts a message and returns success.</p>
          <form onSubmit={send} style={{ marginTop: 10 }}>
            <div className="row">
              <div className="col">
                <label>To User ID</label>
                <input value={toUserId} onChange={(e) => setToUserId(e.target.value)} placeholder="Mongo ObjectId" />
              </div>
            </div>
            <div style={{ marginTop: 10 }}>
              <label>Message</label>
              <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={4} />
            </div>
            {error && <div className="error" style={{ marginTop: 10 }}>{error}</div>}
            {status && <div className="muted" style={{ marginTop: 10 }}><b>{status}</b></div>}
            <div style={{ marginTop: 12 }}>
              <button className="btn" disabled={loading}>
                {loading ? 'Sending...' : 'Send'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}


