import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Mail, Lock, ShieldAlert, Eye, EyeOff, ArrowRight, AlertTriangle } from 'lucide-react';
import { FirebaseError } from 'firebase/app';
import { Button } from '../components/ui/Button';
import { useAuth } from '../lib/AuthContext';

/* Map Firebase auth error codes to friendly messages so the user sees a
   sentence, not "auth/wrong-password". */
function authErrorMessage(code: string): string {
  switch (code) {
    case 'auth/invalid-email':
      return 'That login ID is not valid. It must look like an email (e.g. name@domain.com).';
    case 'auth/user-disabled':
      return 'This account has been disabled.';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Login ID or password is incorrect.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment and try again.';
    case 'auth/network-request-failed':
      return 'Network error — check your connection and retry.';
    default:
      return 'Sign-in failed. Please try again.';
  }
}

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, signIn } = useAuth();

  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /* If the session is restored on refresh, kick straight to the destination */
  useEffect(() => {
    if (user) {
      const dest = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname ?? '/dashboard';
      navigate(dest, { replace: true });
    }
  }, [user, location.state, navigate]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await signIn(loginId.trim(), password);
      const dest = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname ?? '/dashboard';
      navigate(dest, { replace: true });
    } catch (err) {
      const code = err instanceof FirebaseError ? err.code : 'unknown';
      setError(authErrorMessage(code));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '40px',
          background: 'var(--s1)',
          borderRight: '0.5px solid var(--bd)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="sidebar-logo-mark" style={{ width: 36, height: 36, borderRadius: 10 }}>
            <ShieldAlert size={18} />
          </div>
          <div className="text-h2">NGO Connect</div>
        </div>

        <div>
          <div className="text-section" style={{ marginBottom: 14 }}>Super Admin Console</div>
          <div className="text-display" style={{ fontSize: 56, marginBottom: 16 }}>
            Manage 5 NGOs.<br />
            <span className="text-accent">One platform.</span>
          </div>
          <div className="text-body" style={{ maxWidth: 460 }}>
            Approve members, publish activities, broadcast notifications, and govern your
            humanitarian network across India — all from one secure console.
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginTop: 32 }}>
            <div className="stat-block">
              <div className="value text-mono">3,917</div>
              <div className="label">Total members</div>
            </div>
            <div className="stat-block">
              <div className="value text-mono">42</div>
              <div className="label">Active activities</div>
            </div>
            <div className="stat-block">
              <div className="value text-mono">28</div>
              <div className="label">States covered</div>
            </div>
          </div>
        </div>

        <div className="text-xs">© 2026 NGO Connect • All rights reserved</div>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 40,
        }}
      >
        <form
          onSubmit={handleSubmit}
          style={{ width: '100%', maxWidth: 380, display: 'flex', flexDirection: 'column', gap: 18 }}
        >
          <div>
            <div className="text-section" style={{ marginBottom: 8 }}>Sign in</div>
            <div className="text-h1">Super administrator</div>
            <div className="text-sm" style={{ marginTop: 4 }}>
              Sign in with the super admin login ID and password. One person, one account — no other steps.
            </div>
          </div>

          <div>
            <label className="text-label" style={{ display: 'block', marginBottom: 6 }}>Login ID</label>
            <div className="input-with-icon">
              <Mail className="input-icon" />
              <input
                className="input"
                type="email"
                value={loginId}
                onChange={(e) => setLoginId(e.target.value)}
                placeholder="e.g. yourname@gmail.com or admin@yourdomain.in"
                autoComplete="username"
                required
              />
            </div>
            <div className="text-xs" style={{ marginTop: 6, color: 'var(--t3)' }}>
              Must be email-shaped: Gmail or <span className="text-mono">name@yourdomain</span>.
            </div>
          </div>

          <div>
            <label className="text-label" style={{ display: 'block', marginBottom: 6 }}>
              Password
            </label>
            <div className="input-with-icon">
              <Lock className="input-icon" />
              <input
                className="input"
                type={showPwd ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                style={{ paddingRight: 40 }}
                required
              />
              <button
                type="button"
                onClick={() => setShowPwd((s) => !s)}
                aria-label={showPwd ? 'Hide password' : 'Show password'}
                style={{
                  position: 'absolute',
                  right: 10,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--t3)',
                  display: 'flex',
                }}
              >
                {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontSize: 13,
              color: 'var(--t2)',
              cursor: 'pointer',
            }}
          >
            <input type="checkbox" defaultChecked style={{ accentColor: 'var(--pri)' }} />
            <span>Keep me signed in for 30 days</span>
          </label>

          {error && (
            <div
              role="alert"
              className="card-sm"
              style={{
                background: 'var(--dngb)',
                borderColor: 'rgba(220,80,80,0.35)',
                display: 'flex',
                gap: 10,
                padding: '10px 12px',
              }}
            >
              <AlertTriangle size={14} style={{ color: 'var(--dng)', flexShrink: 0, marginTop: 2 }} />
              <div className="text-xs" style={{ color: 'var(--dng)' }}>{error}</div>
            </div>
          )}

          <Button
            type="submit"
            size="lg"
            fullWidth
            disabled={loading}
            rightIcon={<ArrowRight size={16} />}
          >
            {loading ? 'Signing in...' : 'Sign in to console'}
          </Button>

          <div className="text-xs" style={{ textAlign: 'center', marginTop: 12, color: 'var(--t3)' }}>
            Only the super administrator account created for this project can sign in here.
          </div>
        </form>
      </div>
    </div>
  );
}
