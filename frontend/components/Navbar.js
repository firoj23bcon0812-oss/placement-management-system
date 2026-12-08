import Link from 'next/link';
import { useAuth } from '../lib/auth';

export default function Navbar() {
  const { user, logout } = useAuth();
  const dashboard = user && (user.role === 'student' ? '/student' : '/dashboard');
  return (
    <nav className="navbar">
      <div className="nav-inner">
        <Link href="/" className="brand">🎓 Placement Portal</Link>
        <div className="nav-links">
          <Link href="/jobs">Jobs</Link>
          {user ? (
            <>
              <Link href={dashboard}>Dashboard</Link>
              <span className="muted">{user.name} ({user.role})</span>
              <button className="btn btn-dark" onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link href="/login">Login</Link>
              <Link href="/register" className="btn">Sign up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
