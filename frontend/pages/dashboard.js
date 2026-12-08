import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import useGuard from '../components/useGuard';

const STATUSES = ['applied', 'shortlisted', 'interview', 'selected', 'rejected'];
const EMPTY = { title: '', company: '', description: '', location: '', package: '', type: 'Full-time', minCgpa: 0, deadline: '' };

// Used by both Admin (placement cell) and Company.
export default function Dashboard() {
  const { user, ready } = useGuard(['admin', 'company']);
  const [stats, setStats] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [applicants, setApplicants] = useState([]);
  const [openJob, setOpenJob] = useState('');
  const [msg, setMsg] = useState('');

  function load() {
    api('/jobs/manage/list').then(setJobs).catch((e) => setMsg(e.message));
    if (user.role === 'admin') api('/applications/stats/summary').then(setStats).catch(() => {});
  }
  useEffect(() => { if (ready) load(); }, [ready]);
  if (!ready) return <p>Loading…</p>;

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function post(e) {
    e.preventDefault();
    try {
      await api('/jobs', { method: 'POST', body: { ...form, minCgpa: Number(form.minCgpa) } });
      setForm(EMPTY); setMsg('✅ Job posted'); load();
    } catch (err) { setMsg('❌ ' + err.message); }
  }
  async function remove(id) {
    if (!confirm('Delete this job?')) return;
    try { await api('/jobs/' + id, { method: 'DELETE' }); setApplicants([]); setOpenJob(''); load(); }
    catch (err) { setMsg('❌ ' + err.message); }
  }
  async function view(id) {
    try { setApplicants(await api('/applications/job/' + id)); setOpenJob(id); }
    catch (err) { setMsg('❌ ' + err.message); }
  }
  async function setStatus(id, status) {
    try {
      await api('/applications/' + id + '/status', { method: 'PATCH', body: { status } });
      setApplicants(applicants.map((a) => (a._id === id ? { ...a, status } : a)));
    } catch (err) { setMsg('❌ ' + err.message); }
  }

  return (
    <>
      <h2>{user.role === 'admin' ? 'Placement Cell Dashboard' : 'Company Dashboard'}</h2>

      {stats && (
        <div className="grid3">
          <div className="card stat"><b>{stats.jobs}</b><span>Total Jobs</span></div>
          <div className="card stat"><b>{stats.applications}</b><span>Total Applications</span></div>
          <div className="card stat"><b>{stats.selected}</b><span>Students Selected</span></div>
        </div>
      )}

      <form className="card form wide" onSubmit={post}>
        <h3>Post a new job</h3>
        <input placeholder="Job title" required value={form.title} onChange={set('title')} />
        <input placeholder={user.role === 'company' ? 'Company name (default: ' + user.name + ')' : 'Company name'} required={user.role === 'admin'} value={form.company} onChange={set('company')} />
        <input placeholder="Location" value={form.location} onChange={set('location')} />
        <input placeholder="Package (e.g. 8 LPA)" value={form.package} onChange={set('package')} />
        <select value={form.type} onChange={set('type')}><option>Full-time</option><option>Internship</option><option>Part-time</option></select>
        <input type="number" step="0.1" placeholder="Minimum CGPA" value={form.minCgpa} onChange={set('minCgpa')} />
        <label className="muted">Last date to apply</label>
        <input type="date" value={form.deadline} onChange={set('deadline')} />
        <textarea placeholder="Job description" required rows="3" value={form.description} onChange={set('description')} />
        <button className="btn">Post Job</button>
      </form>
      {msg && <p className="notice">{msg}</p>}

      <h3>{user.role === 'admin' ? 'All Jobs' : 'Your Jobs'}</h3>
      {jobs.map((j) => (
        <div className="card between" key={j._id}>
          <div><b>{j.title}</b><p className="muted">{j.company} · {j.type}</p></div>
          <div className="row">
            <button className="btn btn-outline" onClick={() => view(j._id)}>Applicants</button>
            <button className="btn btn-red" onClick={() => remove(j._id)}>Delete</button>
          </div>
        </div>
      ))}
      {jobs.length === 0 && <p className="muted">No jobs yet.</p>}

      {openJob && (
        <div className="card">
          <h3>Applicants</h3>
          {applicants.length === 0 && <p className="muted">No one has applied yet.</p>}
          {applicants.length > 0 && (
            <table>
              <thead><tr><th>Name</th><th>Email</th><th>Branch</th><th>CGPA</th><th>Status</th></tr></thead>
              <tbody>
                {applicants.map((a) => (
                  <tr key={a._id}>
                    <td>{a.student && a.student.name}</td>
                    <td>{a.student && a.student.email}</td>
                    <td>{a.student && a.student.branch}</td>
                    <td>{a.student && a.student.cgpa}</td>
                    <td>
                      <select value={a.status} onChange={(e) => setStatus(a._id, e.target.value)}>
                        {STATUSES.map((s) => <option key={s}>{s}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </>
  );
}
