import { useState, useEffect } from 'react';
import {
  User,
  Lock,
  Palette,
  ShieldCheck,
  Check,
  Smartphone,
  Mail,
  Key,
} from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { useTheme, type AccentKey, type Density, type ThemeMode, type SidebarStyle } from '../lib/ThemeContext';

type Section = 'profile' | 'security' | 'roles' | 'appearance';

export default function Settings() {
  const [section, setSection] = useState<Section>('profile');

  const items: { key: Section; icon: typeof User; label: string }[] = [
    { key: 'profile', icon: User, label: 'Profile' },
    { key: 'security', icon: Lock, label: 'Security' },
    { key: 'roles', icon: ShieldCheck, label: 'Roles & Access' },
    { key: 'appearance', icon: Palette, label: 'Appearance' },
  ];

  return (
    <AppShell title="Settings" subtitle="Personal & workspace preferences">
      <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: 16 }}>
        <Card style={{ padding: 8, height: 'fit-content' }}>
          <div className="nav-section-label" style={{ paddingTop: 8 }}>Sections</div>
          {items.map((item) => (
            <button
              key={item.key}
              onClick={() => setSection(item.key)}
              className={'nav-item' + (section === item.key ? ' active' : '')}
              style={{ width: 'calc(100% - 16px)', textAlign: 'left', cursor: 'pointer' }}
            >
              <item.icon />
              <span>{item.label}</span>
            </button>
          ))}
        </Card>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {section === 'profile' && <ProfileSection />}
          {section === 'security' && <SecuritySection />}
          {section === 'roles' && <RolesSection />}
          {section === 'appearance' && <AppearanceSection />}
        </div>
      </div>
    </AppShell>
  );
}

function ProfileSection() {
  return (
    <>
      <Card>
        <div className="text-h2">Profile</div>
        <div className="text-sm" style={{ marginTop: 4 }}>Update your administrator profile.</div>

        <div style={{ display: 'flex', gap: 16, marginTop: 18, alignItems: 'center' }}>
          <div className="avatar avatar-lg">SA</div>
          <div>
            <Button variant="outline" size="sm">Upload photo</Button>
            <div className="text-xs" style={{ marginTop: 6 }}>JPG, PNG, max 2 MB</div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 18 }}>
          <Field label="First name" defaultValue="Super" />
          <Field label="Last name" defaultValue="Admin" />
          <Field label="Email" defaultValue="admin@ngoconnect.in" />
          <Field label="Phone" defaultValue="+91 91212 21760" />
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 18 }}>
          <Button variant="ghost">Cancel</Button>
          <Button>Save changes</Button>
        </div>
      </Card>
    </>
  );
}

function SecuritySection() {
  return (
    <>
      <Card>
        <div className="text-h2">Security</div>
        <div className="text-sm" style={{ marginTop: 4 }}>
          Password and login protection.
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 18 }}>
          <div className="card-sm" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div className="list-icon"><Key size={14} /></div>
              <div>
                <div className="text-h3">Change password</div>
                <div className="text-xs">Last changed 3 months ago</div>
              </div>
            </div>
            <Button variant="outline" size="sm">Change</Button>
          </div>

          <div className="card-sm" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div className="list-icon"><Smartphone size={14} /></div>
              <div>
                <div className="text-h3">Two-factor authentication</div>
                <div className="text-xs">Receive a code on your phone when signing in</div>
              </div>
            </div>
            <Button variant="approve" size="sm" leftIcon={<Check size={12} />}>Enabled</Button>
          </div>

          <div className="card-sm" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div className="list-icon"><Mail size={14} /></div>
              <div>
                <div className="text-h3">Email alerts on new sign-in</div>
                <div className="text-xs">Get an email when your account is signed in from a new device</div>
              </div>
            </div>
            <Toggle defaultOn />
          </div>
        </div>
      </Card>

      <Card>
        <div className="text-h2">Active sessions</div>
        <div className="text-sm" style={{ marginTop: 4 }}>Devices currently signed in to your account.</div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14 }}>
          {[
            { device: 'MacBook Pro', loc: 'Hyderabad, India', current: true, when: 'Active now' },
            { device: 'iPhone 15 Pro', loc: 'Hyderabad, India', current: false, when: '2 hours ago' },
            { device: 'Chrome on Windows', loc: 'Bengaluru, India', current: false, when: '3 days ago' },
          ].map((s, i) => (
            <div key={i} className="card-sm" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div className="text-h3">
                  {s.device} {s.current && <Badge tone="green">CURRENT</Badge>}
                </div>
                <div className="text-xs">{s.loc} • {s.when}</div>
              </div>
              {!s.current && <Button variant="reject" size="sm">Sign out</Button>}
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}

function RolesSection() {
  const roles = [
    { name: 'Super Admin', desc: 'Full access to all NGOs and management features', count: 1, color: 'red' as const },
    { name: 'Location Admin', desc: 'Manages activities for an assigned state/district', count: 14, color: 'amber' as const },
    { name: 'NGO Member', desc: 'Standard member with read-only access to NGO content', count: 3902, color: 'blue' as const },
  ];
  return (
    <>
      <Card>
        <div className="text-h2">Roles & Access</div>
        <div className="text-sm" style={{ marginTop: 4 }}>Manage permission levels across the platform.</div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 18 }}>
          {roles.map((r) => (
            <div key={r.name} className="card-sm" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div className="list-icon"><ShieldCheck size={14} /></div>
                <div>
                  <div className="text-h3">{r.name}</div>
                  <div className="text-xs">{r.desc}</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Badge tone={r.color}>{r.count} users</Badge>
                <Button variant="ghost" size="sm">Manage</Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <div className="text-h2">Permission matrix</div>
        <div className="text-sm" style={{ marginTop: 4 }}>What each role can do.</div>

        <div style={{ overflowX: 'auto', marginTop: 14 }}>
          <table>
            <thead>
              <tr>
                <th>Capability</th>
                <th>Super Admin</th>
                <th>Location Admin</th>
                <th>Member</th>
              </tr>
            </thead>
            <tbody>
              {[
                { cap: 'Approve memberships', s: true, l: false, m: false },
                { cap: 'Create activities', s: true, l: true, m: false },
                { cap: 'Publish cases', s: true, l: false, m: false },
                { cap: 'Send notifications', s: true, l: true, m: false },
                { cap: 'Edit NGO content', s: true, l: false, m: false },
                { cap: 'View NGO content', s: true, l: true, m: true },
              ].map((p, i) => (
                <tr key={i}>
                  <td>{p.cap}</td>
                  <td>{p.s ? <Check size={14} style={{ color: 'var(--suc)' }} /> : <span className="text-xs">—</span>}</td>
                  <td>{p.l ? <Check size={14} style={{ color: 'var(--suc)' }} /> : <span className="text-xs">—</span>}</td>
                  <td>{p.m ? <Check size={14} style={{ color: 'var(--suc)' }} /> : <span className="text-xs">—</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}

function AppearanceSection() {
  const { prefs, applyPrefs, resetAppearance, resolvedScheme } = useTheme();
  const [draftTheme, setDraftTheme] = useState<ThemeMode>(prefs.theme);
  const [draftAccent, setDraftAccent] = useState<AccentKey>(prefs.accent);
  const [draftDensity, setDraftDensity] = useState<Density>(prefs.density);
  const [draftSidebar, setDraftSidebar] = useState<SidebarStyle>(prefs.sidebar);
  const [banner, setBanner] = useState<string | null>(null);

  useEffect(() => {
    setDraftTheme(prefs.theme);
    setDraftAccent(prefs.accent);
    setDraftDensity(prefs.density);
    setDraftSidebar(prefs.sidebar);
  }, [prefs.theme, prefs.accent, prefs.density, prefs.sidebar]);

  const accents: { key: AccentKey; color: string; label: string; sub: string }[] = [
    { key: 'blue',     color: '#0A84FF', label: 'Blue',     sub: 'System default' },
    { key: 'indigo',   color: '#5E5CE6', label: 'Indigo',   sub: 'Reminders / Notes' },
    { key: 'mint',     color: '#66D4CF', label: 'Mint',     sub: 'Calm, low strain' },
    { key: 'brown',    color: '#AC8E68', label: 'Brown',    sub: 'Warm, leather' },
    { key: 'graphite', color: '#98989D', label: 'Graphite', sub: 'Near-monochrome' },
    { key: 'paper',    color: '#EDEAE2', label: 'Paper',    sub: 'Off-white · inverts in light mode' },
  ];

  return (
    <>
      {banner && (
        <div
          className="card-sm"
          style={{
            background: 'var(--sucb)',
            borderColor: 'rgba(26,140,94,0.35)',
            color: 'var(--suc)',
            fontSize: 13,
            fontWeight: 600,
            marginBottom: 4,
          }}
        >
          {banner}
        </div>
      )}
      <Card>
        <div className="text-h2">Theme</div>
        <div className="text-sm" style={{ marginTop: 4 }}>Choose your dashboard color mode.</div>
        {draftTheme === 'auto' && (
          <div className="text-xs" style={{ marginTop: 8 }}>
            Preview follows your system: currently <strong style={{ color: 'var(--t1)' }}>{resolvedScheme}</strong> mode.
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginTop: 18 }}>
          {(['dark', 'light', 'auto'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setDraftTheme(t)}
              className="card-sm"
              style={{
                cursor: 'pointer',
                textAlign: 'center',
                padding: 18,
                borderColor: draftTheme === t ? 'rgba(79,110,247,0.4)' : 'var(--bd)',
                background: draftTheme === t ? 'var(--prs)' : 'var(--s2)',
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: 70,
                  borderRadius: 12,
                  border: '0.5px solid var(--bd)',
                  overflow: 'hidden',
                  display: 'flex',
                }}
              >
                {t === 'dark' && (
                  <div style={{ flex: 1, background: '#0F1013' }} />
                )}
                {t === 'light' && (
                  <div style={{ flex: 1, background: '#F0F5FF' }} />
                )}
                {t === 'auto' && (
                  <>
                    <div style={{ flex: 1, background: '#0F1013' }} />
                    <div style={{ flex: 1, background: '#F0F5FF' }} />
                  </>
                )}
              </div>
              <div className="text-h3" style={{ marginTop: 10, color: draftTheme === t ? 'var(--prl)' : 'var(--t1)' }}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </div>
            </button>
          ))}
        </div>
      </Card>

      <Card>
        <div className="text-h2">Accent color</div>
        <div className="text-sm" style={{ marginTop: 4 }}>
          Tinted from Apple's SF system palette. Each color has a dedicated dark and light variant.
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: 10,
            marginTop: 18,
          }}
        >
          {accents.map((a) => {
            const selected = draftAccent === a.key;
            return (
              <button
                key={a.key}
                type="button"
                onClick={() => setDraftAccent(a.key)}
                className="card-sm"
                style={{
                  cursor: 'pointer',
                  textAlign: 'left',
                  borderColor: selected ? a.color : 'var(--bd)',
                  background: 'var(--s2)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: 12,
                  position: 'relative',
                  transition: 'border-color var(--fast) var(--ease)',
                }}
              >
                <span
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 999,
                    background: a.color,
                    flexShrink: 0,
                    boxShadow: selected
                      ? `0 0 0 2px var(--s2), 0 0 0 4px ${a.color}`
                      : 'inset 0 0 0 0.5px rgba(255,255,255,0.08)',
                    transition: 'box-shadow var(--fast) var(--ease)',
                  }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="text-h3" style={{ fontSize: 13 }}>{a.label}</div>
                  <div className="text-xs" style={{ marginTop: 2 }}>{a.sub}</div>
                </div>
                {selected && <Check size={14} style={{ color: a.color, flexShrink: 0 }} />}
              </button>
            );
          })}
        </div>
      </Card>

      <Card>
        <div className="text-h2">Sidebar style</div>
        <div className="text-sm" style={{ marginTop: 4 }}>
          Choose how the navigation rail looks. <strong style={{ color: 'var(--t1)' }}>Always dark</strong> matches the FinPoint / Resq.io aesthetic even in light mode.
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 18 }}>
          {(
            [
              { key: 'match' as const, label: 'Match theme', sub: 'Light rail in light mode, dark rail in dark mode', preview: ['#FFFFFF', '#0E1422'] },
              { key: 'dark'  as const, label: 'Always dark',  sub: 'Keep the rail dark even in light mode',         preview: ['#0E1422', '#0E1422'] },
            ]
          ).map((s) => (
            <button
              key={s.key}
              type="button"
              onClick={() => setDraftSidebar(s.key)}
              className="card-sm"
              style={{
                cursor: 'pointer',
                textAlign: 'left',
                borderColor: draftSidebar === s.key ? 'rgba(79,110,247,0.4)' : 'var(--bd)',
                background: draftSidebar === s.key ? 'var(--prs)' : 'var(--s2)',
              }}
            >
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <div style={{ display: 'flex', borderRadius: 8, overflow: 'hidden', border: '0.5px solid var(--bd)' }}>
                  <div style={{ width: 18, height: 32, background: s.preview[0] }} />
                  <div style={{ width: 56, height: 32, background: s.preview[1] === '#0E1422' ? '#F5F7FB' : '#0E1422' }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="text-h3" style={{ color: draftSidebar === s.key ? 'var(--prl)' : 'var(--t1)' }}>{s.label}</div>
                  <div className="text-xs" style={{ marginTop: 2 }}>{s.sub}</div>
                </div>
                {draftSidebar === s.key && <Check size={14} style={{ color: 'var(--prl)' }} />}
              </div>
            </button>
          ))}
        </div>
      </Card>

      <Card>
        <div className="text-h2">Density</div>
        <div className="text-sm" style={{ marginTop: 4 }}>Adjust the spacing of tables and lists.</div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 18 }}>
          {(['comfortable', 'compact'] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDraftDensity(d)}
              className="card-sm"
              style={{
                cursor: 'pointer',
                textAlign: 'left',
                borderColor: draftDensity === d ? 'rgba(79,110,247,0.4)' : 'var(--bd)',
                background: draftDensity === d ? 'var(--prs)' : 'var(--s2)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div className="text-h3" style={{ color: draftDensity === d ? 'var(--prl)' : 'var(--t1)' }}>
                  {d.charAt(0).toUpperCase() + d.slice(1)}
                </div>
                {draftDensity === d && <Check size={14} style={{ color: 'var(--prl)' }} />}
              </div>
              <div className="text-xs" style={{ marginTop: 4 }}>
                {d === 'comfortable' ? 'Standard spacing for readability' : 'Tighter spacing to fit more on screen'}
              </div>
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 18 }}>
          <Button
            variant="ghost"
            type="button"
            onClick={() => {
              resetAppearance();
              setDraftTheme('dark');
              setDraftAccent('blue');
              setDraftDensity('comfortable');
              setDraftSidebar('match');
              setBanner('Appearance reset to defaults and saved to this browser.');
              window.setTimeout(() => setBanner(null), 4500);
            }}
          >
            Reset to defaults
          </Button>
          <Button
            type="button"
            onClick={() => {
              applyPrefs({
                ...prefs,
                theme: draftTheme,
                accent: draftAccent,
                density: draftDensity,
                sidebar: draftSidebar,
              });
              setBanner('Appearance applied. Saved to this browser (localStorage).');
              window.setTimeout(() => setBanner(null), 4500);
            }}
          >
            Apply changes
          </Button>
        </div>
      </Card>
    </>
  );
}

function Field({ label, defaultValue }: { label: string; defaultValue?: string }) {
  return (
    <div>
      <label className="text-label" style={{ display: 'block', marginBottom: 6 }}>{label}</label>
      <input className="input" defaultValue={defaultValue} />
    </div>
  );
}

function Toggle({ defaultOn }: { defaultOn?: boolean }) {
  const [on, setOn] = useState(!!defaultOn);
  return (
    <button
      onClick={() => setOn((s) => !s)}
      style={{
        width: 38,
        height: 22,
        borderRadius: 999,
        background: on ? 'var(--pri)' : 'var(--s3)',
        border: '0.5px solid var(--bd)',
        position: 'relative',
        cursor: 'pointer',
        transition: 'background var(--fast) var(--ease)',
      }}
      aria-label="Toggle"
    >
      <span
        style={{
          position: 'absolute',
          top: 2,
          left: on ? 18 : 2,
          width: 16,
          height: 16,
          borderRadius: '50%',
          background: '#fff',
          transition: 'left var(--fast) var(--ease)',
        }}
      />
    </button>
  );
}
