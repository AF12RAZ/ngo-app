import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Building2,
  Users,
  ClipboardCheck,
  Calendar,
  FolderClosed,
  ShieldCheck,
  Bell,
  Settings,
  ShieldAlert,
  LogOut,
} from 'lucide-react';
import { useAuth } from '../../lib/AuthContext';

interface NavLinkItem {
  to: string;
  icon: typeof LayoutDashboard;
  label: string;
  /** Numeric notification count — always rendered as a red badge */
  badge?: string;
}

const main: NavLinkItem[] = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/ngos', icon: Building2, label: 'NGOs' },
  { to: '/members', icon: Users, label: 'Members' },
  { to: '/applications', icon: ClipboardCheck, label: 'Applications', badge: '4' },
  { to: '/activities', icon: Calendar, label: 'Activities' },
  { to: '/cases', icon: FolderClosed, label: 'Cases', badge: '3' },
];

const admin: NavLinkItem[] = [
  { to: '/location-admins', icon: ShieldCheck, label: 'Location Admins' },
  { to: '/notifications', icon: Bell, label: 'Notifications', badge: '2' },
  { to: '/settings', icon: Settings, label: 'Settings' },
];

function NavRow({ item }: { item: NavLinkItem }) {
  const Icon = item.icon;
  return (
    <NavLink
      to={item.to}
      className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}
      title={item.label}
    >
      <Icon />
      <span>{item.label}</span>
      {item.badge && (
        <>
          <span className="nav-badge red">{item.badge}</span>
          <span className="rail-dot" aria-hidden="true">{item.badge}</span>
        </>
      )}
    </NavLink>
  );
}

export function Sidebar() {
  const { user, signOutUser } = useAuth();
  const navigate = useNavigate();

  const email = user?.email ?? 'admin@ngoconnect.in';
  const initials = (user?.email ?? 'SA')
    .split(/[@.]/)[0]
    .slice(0, 2)
    .toUpperCase();

  async function handleSignOut() {
    await signOutUser();
    navigate('/login', { replace: true });
  }

  return (
    <div className="sidebar-rail" aria-label="Main navigation">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="sidebar-logo-mark">
            <ShieldAlert size={14} />
          </div>
          <span>NGO Connect</span>
        </div>

        <div className="nav-section-label">
          <span>Workspace</span>
        </div>
        {main.map((item) => (
          <NavRow key={item.to} item={item} />
        ))}

        <div className="nav-section-label rail-divider">
          <span>Administration</span>
        </div>
        {admin.map((item) => (
          <NavRow key={item.to} item={item} />
        ))}

        <div style={{ flex: 1 }} />

        <div style={{ padding: '16px' }}>
          <div
            className="card-sm sidebar-user-card"
            style={{ display: 'flex', alignItems: 'center', gap: 10 }}
          >
            <div className="avatar avatar-sm">{initials}</div>
            <div className="sidebar-user-meta" style={{ minWidth: 0, flex: 1 }}>
              <div className="text-h3" style={{ fontSize: 12, lineHeight: 1.2 }}>
                Super Admin
              </div>
              <div
                className="text-xs"
                style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
                title={email}
              >
                {email}
              </div>
            </div>
            <button
              type="button"
              className="icon-btn sidebar-signout"
              onClick={handleSignOut}
              aria-label="Sign out"
              title="Sign out"
            >
              <LogOut size={14} />
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
