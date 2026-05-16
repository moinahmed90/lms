import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LogoutPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = window.setTimeout(() => navigate('/', { replace: true }), 1400);
    return () => window.clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
      <h2 className="text-2xl font-semibold text-slate-900">You are logged out</h2>
      <p className="mt-4 text-sm text-slate-500">Redirecting to dashboard shortly.</p>
    </div>
  );
}
