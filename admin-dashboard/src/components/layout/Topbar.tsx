import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Bell,
  Plus,
  FilePlus,
  UserPlus,
  Megaphone,
  ShieldCheck,
  FolderClosed,
  LogOut,
  User as UserIcon,
  Settings as SettingsIcon,
} from 'lucide-react';
import { useAuth } from '../../lib/AuthContext';

interface TopbarProps {
  title?: string;
  subtitle?: string;
}

const quickActions = [
  { label: 'Create activity', icon: FilePlus, to: '/activities' },
  { label: 'Add member', icon: UserPlus, to: '/members' },
  { label: 'New case', icon: FolderClosed, to: '/cases' },
  { label: 'Send announcement', icon: Megaphone, to: '/notifications' },
  { label: 'Assign location admin', icon: ShieldCheck, to: '/location-admins' },
];

const recentNotifications = [
  { id: 1, title: 'New application from Rohit Kumar', time: '2 min ago', unread: true, tone: 'pink' },
  { id: 2, title: 'Activity AC-502 started in Bengaluru', time: '38 min ago', unread: true, tone: 'blue' },
  { id: 3, title: 'Case C-305 opened — high priority', time: '1 hour ago', unread: true, tone: 'amber' },
  { id: 4, title: 'Lakshmi Nair assigned as location admin', time: '5 hours ago', unread: false, tone: 'teal' },
];

export function Topbar({ title = 'Dashboard', subtitle }: TopbarProps) {
  const navigate = useNavigate();
  const { user, signOutUser } = useAuth();
  const [openMenu, setOpenMenu] = useState<'qa' | 'bell' | 'user' | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  const initials = (user?.email ?? 'SA')
    .split(/[@.]/)[0]
    .slice(0, 2)
    .toUpperCase();

  async function handleSignOut() {
    setOpenMenu(null);
    await signOutUser();
    navigate('/login', { replace: true });
  }

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpenMenu(null);
    }
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  return (
    <header className="topbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div>
          <div className="text-h2">{title}</div>
          {subtitle && <div className="text-xs">{subtitle}</div>}
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          flex: 1,
          justifyContent: 'center',
          maxWidth: 480,
        }}
      >
        <div className="input-with-icon" style={{ width: '100%' }}>
          <Search className="input-icon" />
          <input className="input" placeholder="Search members, NGOs, cases..." style={{ height: 38 }} />
        </div>
      </div>

      <div ref={ref} style={{ display: 'flex', alignItems: 'center', gap: 8, position: 'relative' }}>
        <div style={{ position: 'relative' }}>
          <button
            className="btn btn-primary btn-sm"
            style={{ height: 36 }}
            onClick={() => setOpenMenu(openMenu === 'qa' ? null : 'qa')}
          >
            <Plus size={14} />
            <span>Quick Action</span>
          </button>
          {openMenu === 'qa' && (
            <div
              style={{
                position: 'absolute',
                right: 0,
                top: 'calc(100% + 8px)',
                width: 240,
                background: 'var(--s1)',
                border: '0.5px solid var(--bd)',
                borderRadius: 14,
                padding: 6,
                zIndex: 200,
                animation: 'scaleIn 200ms var(--ease)',
              }}
            >
              {quickActions.map((qa) => (
                <button
                  key={qa.label}
                  onClick={() => { setOpenMenu(null); navigate(qa.to); }}
                  className="nav-item"
                  style={{ width: 'calc(100% - 4px)', cursor: 'pointer', textAlign: 'left' }}
                >
                  <qa.icon />
                  <span>{qa.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div style={{ position: 'relative' }}>
          <button
            className="icon-btn"
            aria-label="Notifications"
            onClick={() => setOpenMenu(openMenu === 'bell' ? null : 'bell')}
            style={{ position: 'relative' }}
          >
            <Bell size={16} />
            {(() => {
              const count = recentNotifications.filter((n) => n.unread).length;
              if (!count) return null;
              return (
                <span
                  style={{
                    position: 'absolute',
                    top: -4,
                    right: -4,
                    minWidth: 18,
                    height: 18,
                    padding: '0 5px',
                    borderRadius: 999,
                    background: 'var(--dng)',
                    color: '#FFFFFF',
                    border: '1.5px solid var(--bg)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 10,
                    fontWeight: 700,
                    lineHeight: 1,
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {count > 9 ? '9+' : count}
                </span>
              );
            })()}
          </button>
          {openMenu === 'bell' && (
            <div
              style={{
                position: 'absolute',
                right: 0,
                top: 'calc(100% + 8px)',
                width: 320,
                background: 'var(--s1)',
                border: '0.5px solid var(--bd)',
                borderRadius: 16,
                overflow: 'hidden',
                zIndex: 200,
                animation: 'scaleIn 200ms var(--ease)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '14px 16px',
                  borderBottom: '0.5px solid var(--bd)',
                }}
              >
                <div className="text-h3">Notifications</div>
                <span className="badge badge-red">3 NEW</span>
              </div>
              <div style={{ maxHeight: 360, overflowY: 'auto' }}>
                {recentNotifications.map((n) => (
                  <div key={n.id} className="list-item" style={{ padding: '12px 16px' }}>
                    <span
                      className="dot"
                      style={{
                        background:
                          n.tone === 'pink' ? '#E8408A'
                          : n.tone === 'blue' ? '#4F6EF7'
                          : n.tone === 'amber' ? '#F2C94C'
                          : '#1A8C8C',
                        marginTop: 6,
                        width: 8,
                        height: 8,
                      }}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="text-sm" style={{ color: n.unread ? 'var(--t1)' : 'var(--t2)' }}>
                        {n.title}
                      </div>
                      <div className="text-xs">{n.time}</div>
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => { setOpenMenu(null); navigate('/notifications'); }}
                style={{
                  width: '100%',
                  padding: '12px',
                  background: 'var(--s2)',
                  border: 'none',
                  borderTop: '0.5px solid var(--bd)',
                  color: 'var(--prl)',
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontSize: 13,
                }}
              >
                View all notifications
              </button>
            </div>
          )}
        </div>

        <div style={{ position: 'relative' }}>
          <button
            type="button"
            onClick={() => setOpenMenu(openMenu === 'user' ? null : 'user')}
            aria-label="Account menu"
            style={{
              background: 'transparent',
              border: 'none',
              padding: 0,
              cursor: 'pointer',
              borderRadius: 999,
            }}
          >
            <div className="avatar-wrap">
              <div className="avatar avatar-md">{initials}</div>
              <span className="notif-dot" />
            </div>
          </button>
          {openMenu === 'user' && (
            <div
              style={{
                position: 'absolute',
                right: 0,
                top: 'calc(100% + 8px)',
                width: 240,
                background: 'var(--s1)',
                border: '0.5px solid var(--bd)',
                borderRadius: 14,
                padding: 6,
                zIndex: 200,
                animation: 'scaleIn 200ms var(--ease)',
              }}
            >
              <div
                style={{
                  padding: '10px 12px',
                  borderBottom: '0.5px solid var(--bd)',
                  marginBottom: 4,
                }}
              >
                <div className="text-h3" style={{ fontSize: 13 }}>Super Admin</div>
                <div className="text-xs" style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {user?.email ?? '—'}
                </div>
              </div>
              <button
                onClick={() => { setOpenMenu(null); navigate('/settings'); }}
                className="nav-item"
                style={{ width: 'calc(100% - 4px)', cursor: 'pointer', textAlign: 'left' }}
              >
                <UserIcon />
                <span>Profile</span>
              </button>
              <button
                onClick={() => { setOpenMenu(null); navigate('/settings'); }}
                className="nav-item"
                style={{ width: 'calc(100% - 4px)', cursor: 'pointer', textAlign: 'left' }}
              >
                <SettingsIcon />
                <span>Settings</span>
              </button>
              <button
                onClick={handleSignOut}
                className="nav-item"
                style={{
                  width: 'calc(100% - 4px)',
                  cursor: 'pointer',
                  textAlign: 'left',
                  color: 'var(--dng)',
                }}
              >
                <LogOut />
                <span>Sign out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
