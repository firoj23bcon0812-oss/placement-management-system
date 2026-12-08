import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import { useAuth } from '../lib/auth';

export default function Jobs() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [applied, setApplied] = useState([]); // applications of the logged-in student
  const [showApplied, setShowApplied] = useState(false);
  const [q, setQ] = useState('');
  const [msg, setMsg] = useState('');
  const [selected, setSelected] = useState(null); // job whose details are open

  const load = () => api('/jobs?q=' + encodeURIComponent(q)).then(setJobs).catch((e) => setMsg('❌ ' + e.message));
  const loadApplied = () => api('/applications/mine').then(setApplied).catch(() => {});

  useEffect(() => { load(); }, []);
  useEffect(() => {
    if (user && user.role === 'student') loadApplied();
    else { setApplied([]); setShowApplied(false); }
  }, [user]);

  const appliedIds = new Set(applied.filter((a) => a.job).map((a) => a.job._id));

  async function apply(id) {
    try {
      await api('/applications/' + id, { method: 'POST' });
      setMsg('✅ Applied successfully!');
      loadApplied();
    } catch (e) { setMsg('❌ ' + e.message); }
  }

  const isStudent = user && user.role === 'student';

  return (
    <>
      <div className="between jobs-header">
        <h2>Available Jobs</h2>
        {isStudent && (
          <div className="applied-wrap">
            <button className="btn btn-green" onClick={() => setShowApplied(!showApplied)}>
              📋 My Applied Jobs ({applied.length})
            </button>
            {showApplied && (
              <div className="applied-panel">
                <div className="between">
                  <b>Jobs you applied to</b>
                  <button className="close-btn" onClick={() => setShowApplied(false)}>✕</button>
                </div>
                {applied.length === 0 && <p className="muted">You haven't applied to any job yet.</p>}
                {applied.map((a) => (
                  <div className="applied-item" key={a._id}>
                    <div>
                      <b>{a.job ? a.job.title : 'Job removed'}</b>
                      <p className="muted">{a.job ? a.job.company : ''} · {new Date(a.createdAt).toLocaleDateString()}</p>
                    </div>
                    <span className={'badge status-' + a.status}>{a.status}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="row">
        <input placeholder="Search by title or company…" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && load()} />
        <button className="btn" onClick={load}>Search</button>
      </div>
      {msg && <p className="notice">{msg}</p>}
      <div className="grid2">
        {jobs.map((j) => (
          <div className="card job-card" key={j._id} onClick={() => setSelected(j)}>
            <div className="between"><h3>{j.title}</h3><span className="badge">{j.type}</span></div>
            <p className="muted">{j.company} · {j.location || 'Location not set'}</p>
            <p>{j.description}</p>
            <p className="muted link-hint">Click to view details</p>
            <p className="muted">💰 {j.package || 'N/A'} · Min CGPA: {j.minCgpa || 0}{j.deadline ? ' · Deadline: ' + new Date(j.deadline).toLocaleDateString() : ''}</p>
            {isStudent && (appliedIds.has(j._id)
              ? <button className="btn btn-outline" disabled>✔ Applied</button>
              : <button className="btn btn-green" onClick={(e) => { e.stopPropagation(); apply(j._id); }}>Apply</button>)}
            {!user && <p className="muted">Login as a student to apply.</p>}
          </div>
        ))}
      </div>
      {selected && (
        <div className="modal-bg" onClick={() => setSelected(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="between">
              <h2>{selected.title}</h2>
              <button className="close-btn" onClick={() => setSelected(null)}>✕</button>
            </div>
            <p className="detail-row"><b>Company:</b> {selected.company}</p>
            <p className="detail-row"><b>Role:</b> {selected.title} <span className="badge">{selected.type}</span></p>
            <p className="detail-row"><b>Location:</b> {selected.location || 'Not set'}</p>
            <p className="detail-row"><b>Package:</b> {selected.package || 'N/A'}</p>
            <p className="detail-row"><b>PPO:</b> {selected.ppo || 'Not applicable'}</p>
            <p className="detail-row"><b>Min CGPA:</b> {selected.minCgpa || 0}{selected.deadline ? ' · Deadline: ' + new Date(selected.deadline).toLocaleDateString() : ''}</p>
            <p className="detail-row"><b>Job Description (JD):</b></p>
            <p>{selected.jd || selected.description}</p>
            {isStudent && (appliedIds.has(selected._id)
              ? <button className="btn btn-outline" disabled>✔ Applied</button>
              : <button className="btn btn-green" onClick={() => apply(selected._id)}>Apply</button>)}
          </div>
        </div>
      )}
      {jobs.length === 0 && <p className="muted">No jobs found.</p>}
    </>
  );
}
