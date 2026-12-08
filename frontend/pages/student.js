import { useEffect, useState } from 'react';
import Link from 'next/link';
import { api } from '../lib/api';
import useGuard from '../components/useGuard';

const STEPS = ['applied', 'shortlisted', 'interview', 'selected'];

export default function StudentDashboard() {
  const { user, ready } = useGuard(['student']);
  const [apps, setApps] = useState([]);
  useEffect(() => { if (ready) api('/applications/mine').then(setApps).catch(() => {}); }, [ready]);
  if (!ready) return <p>Loading…</p>;

  return (
    <>
      <h2>Welcome, {user.name} 👋</h2>
      <p className="muted">You have applied to {apps.length} job(s). <Link href="/jobs">Browse more jobs →</Link></p>
      {apps.map((a) => (
        <div className="card" key={a._id}>
          <div className="between">
            <div><h3>{a.job ? a.job.title : 'Job removed'}</h3><p className="muted">{a.job ? a.job.company : ''}</p></div>
            <span className={'badge status-' + a.status}>{a.status}</span>
          </div>
          {a.status === 'rejected' ? (
            <p className="error">Unfortunately you were not selected for this one.</p>
          ) : (
            <div className="steps">
              {STEPS.map((s, i) => (
                <div key={s} className={'step' + (i <= STEPS.indexOf(a.status) ? ' done' : '')}>{s}</div>
              ))}
            </div>
          )}
        </div>
      ))}
      {apps.length === 0 && <p className="muted">No applications yet.</p>}
    </>
  );
}
