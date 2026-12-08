import { useState } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '../lib/auth';

export default function Register() {
  const { register } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ role: 'student', name: '', email: '', password: '', branch: '', year: '', cgpa: '' });
  const [error, setError] = useState('');
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    try {
      const body = { ...form, year: Number(form.year) || undefined, cgpa: Number(form.cgpa) || undefined };
      const user = await register(body);
      router.push(user.role === 'student' ? '/student' : '/dashboard');
    } catch (err) { setError(err.message); }
  }

  return (
    <form className="card form" onSubmit={submit}>
      <h2>Sign up</h2>
      {error && <p className="error">{error}</p>}
      <select value={form.role} onChange={set('role')}>
        <option value="student">I am a Student</option>
        <option value="company">I am a Company</option>
      </select>
      <input placeholder={form.role === 'company' ? 'Company name' : 'Full name'} required value={form.name} onChange={set('name')} />
      <input type="email" placeholder="Email" required value={form.email} onChange={set('email')} />
      <input type="password" placeholder="Password (min 6 characters)" required minLength={6} value={form.password} onChange={set('password')} />
      {form.role === 'student' && (
        <>
          <input placeholder="Branch (e.g. CSE)" value={form.branch} onChange={set('branch')} />
          <input type="number" placeholder="Year (1-4)" value={form.year} onChange={set('year')} />
          <input type="number" step="0.01" placeholder="CGPA (e.g. 8.2)" value={form.cgpa} onChange={set('cgpa')} />
        </>
      )}
      <button className="btn">Create account</button>
    </form>
  );
}
