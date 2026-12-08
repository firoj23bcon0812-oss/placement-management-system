import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '../lib/auth';

// Redirects to /login if not logged in, or to / if the role is not allowed.
export default function useGuard(roles) {
  const { user, loading } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (loading) return;
    if (!user) router.replace('/login');
    else if (!roles.includes(user.role)) router.replace('/');
  }, [user, loading]);
  return { user, ready: !loading && user && roles.includes(user.role) };
}
