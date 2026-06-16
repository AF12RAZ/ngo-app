import {
  ArrowUpRight,
  ArrowDownRight,
  ArrowRight,
  ShieldCheck,
  ClipboardCheck,
  Bell,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { AppShell } from '../components/layout/AppShell';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { NgoBadge, StatusBadge } from '../components/ui/Badge';
import {
  approvalsTrend,
  feed,
  ngos,
  applications,
  cases,
  members,
} from '../lib/mockData';

const distributionData = [
  { name: 'Active', value: members.filter((m) => m.status === 'active').length, color: '#E8408A' },
  { name: 'Pending', value: members.filter((m) => m.status === 'pending').length, color: '#F2C94C' },
  { name: 'Rejected', value: members.filter((m) => m.status === 'rejected').length, color: '#4F6EF7' },
];

export default function Dashboard() {
  const pendingCount = applications.filter((a) => a.status !== 'approved' && a.status !== 'rejected').length;
  const activeNgoCount = ngos.length;
  const highCases = cases.filter((c) => c.priority === 'high').length;

  return (
    <AppShell title="Overview" subtitle="Live snapshot of your NGO network">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {/* Hero — Welcome banner with percentage pills + circular stats */}
        <Card>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.4fr 1fr',
              gap: 28,
              alignItems: 'center',
            }}
          >
            <div>
              <div className="text-section" style={{ marginBottom: 10 }}>
                Super Admin Console
              </div>
              <div className="text-display" style={{ fontSize: 38 }}>
                Welcome back, <span className="text-accent">Admin</span>
              </div>
              <div className="text-body" style={{ marginTop: 8, maxWidth: 520 }}>
                Five organizations. One mission.{' '}
                <span style={{ color: 'var(--t1)' }}>{members.length.toLocaleString()}+ members</span> across India.
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: 10,
                  marginTop: 22,
                  maxWidth: 520,
                }}
              >
                <div>
                  <div className="text-xs" style={{ marginBottom: 6 }}>Approvals</div>
                  <div className="pct-pill pct-pink">20%</div>
                </div>
                <div>
                  <div className="text-xs" style={{ marginBottom: 6 }}>Activities</div>
                  <div className="pct-pill pct-white">25%</div>
                </div>
                <div>
                  <div className="text-xs" style={{ marginBottom: 6 }}>Cases</div>
                  <div className="pct-pill pct-dark">40%</div>
                </div>
                <div>
                  <div className="text-xs" style={{ marginBottom: 6 }}>Reports</div>
                  <div className="pct-pill pct-stripe">15%</div>
                </div>
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 14,
                paddingLeft: 24,
                borderLeft: '0.5px solid var(--bd)',
              }}
            >
              <div>
                <div className="circ-stat">
                  <div className="circ-badge down">-12%</div>
                  <div>
                    <div className="circ-num">{pendingCount}</div>
                    <div className="circ-label">Pending approvals</div>
                  </div>
                </div>
              </div>
              <div>
                <div className="circ-stat">
                  <div className="circ-badge up">+24%</div>
                  <div>
                    <div className="circ-num">{activeNgoCount}</div>
                    <div className="circ-label">Active NGOs</div>
                  </div>
                </div>
              </div>
              <div>
                <div className="circ-stat">
                  <div className="circ-badge down">-04%</div>
                  <div>
                    <div className="circ-num">{highCases}</div>
                    <div className="circ-label">High priority cases</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Big chart + Vulnerability-style feature card */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 14 }}>
          <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div className="text-h2">Approvals & member growth</div>
                <div className="text-xs" style={{ marginTop: 2 }}>Combined trend over the last 6 months</div>
              </div>
              <div className="nav-pill-group">
                <button className="nav-pill">12m</button>
                <button className="nav-pill active">6m</button>
                <button className="nav-pill">30d</button>
              </div>
            </div>

            <div style={{ height: 280, marginTop: 16 }}>
              <ResponsiveContainer>
                <AreaChart data={approvalsTrend}>
                  <defs>
                    <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#E8408A" stopOpacity={0.45} />
                      <stop offset="100%" stopColor="#E8408A" stopOpacity={0.0} />
                    </linearGradient>
                    <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#4F6EF7" stopOpacity={0.45} />
                      <stop offset="100%" stopColor="#4F6EF7" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="var(--bd)" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="month" stroke="var(--t3)" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="var(--t3)" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      background: 'var(--s2)',
                      border: '0.5px solid var(--bd)',
                      borderRadius: 12,
                      color: 'var(--t1)',
                      fontSize: 12,
                    }}
                  />
                  <Area type="monotone" dataKey="approvals" stroke="#E8408A" strokeWidth={2.5} fill="url(#g1)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div style={{ display: 'flex', gap: 18, marginTop: 8, paddingTop: 14, borderTop: '0.5px solid var(--bd)' }}>
              <Legendish color="#E8408A" label="Approvals" value="124" delta="+18%" up />
              <Legendish color="#4F6EF7" label="New members" value="312" delta="+24%" up />
              <Legendish color="#F2C94C" label="Cases opened" value="42" delta="-6%" />
            </div>
          </Card>

          <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div className="text-section" style={{ marginBottom: 6, color: 'var(--prl)' }}>
                  Needs your attention
                </div>
                <div className="text-h2">Action needed</div>
              </div>
              <button className="icon-btn" aria-label="Open">
                <ArrowUpRight size={14} />
              </button>
            </div>
            <div className="text-sm" style={{ marginTop: 8 }}>
              Items waiting for your verification today.
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 18 }}>
              <div className="action-row">
                <span className="action-row__icon"><ClipboardCheck size={14} /></span>
                <span className="action-row__label">Pending approvals</span>
                <span className="action-row__count">{pendingCount}</span>
              </div>
              <div className="action-row">
                <span className="action-row__icon"><ShieldCheck size={14} /></span>
                <span className="action-row__label">Cases to triage</span>
                <span className="action-row__count">{highCases}</span>
              </div>
              <div className="action-row">
                <span className="action-row__icon"><Bell size={14} /></span>
                <span className="action-row__label">Drafts ready to send</span>
                <span className="action-row__count">2</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Active applications + Member status donut */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 14 }}>
          <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div className="text-h2">Active applications</div>
                <div className="text-xs" style={{ marginTop: 2 }}>Awaiting your review</div>
              </div>
              <div className="nav-pill-group">
                <button className="nav-pill active">Newest</button>
                <button className="nav-pill">All</button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14 }}>
              {applications
                .filter((a) => a.status !== 'approved' && a.status !== 'rejected')
                .slice(0, 3)
                .map((a) => (
                  <div key={a.id} className="card-sm" style={{ padding: 14 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <StatusBadge status={a.status} />
                      <span className="text-xs">{a.id}</span>
                    </div>
                    <div className="text-h3" style={{ marginTop: 10 }}>{a.memberName}</div>
                    <div className="text-xs" style={{ marginTop: 4 }}>
                      {a.txnId} • ₹{a.amount.toLocaleString()}
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginTop: 12,
                        paddingTop: 10,
                        borderTop: '0.5px solid var(--bd)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div className="avatar avatar-sm">{a.memberName.charAt(0)}</div>
                        <span className="text-xs">{a.submittedAt}</span>
                      </div>
                      <NgoBadge ngo={a.ngo} />
                    </div>
                  </div>
                ))}
            </div>
          </Card>

          <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="text-h2">Member status</div>
              <button className="icon-btn" style={{ width: 28, height: 28, borderRadius: 8 }}>
                <ArrowUpRight size={12} />
              </button>
            </div>

            <div style={{ height: 200, marginTop: 12, position: 'relative' }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={distributionData}
                    innerRadius={56}
                    outerRadius={86}
                    paddingAngle={3}
                    dataKey="value"
                    stroke="none"
                  >
                    {distributionData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: 'var(--s2)',
                      border: '0.5px solid var(--bd)',
                      borderRadius: 12,
                      color: 'var(--t1)',
                      fontSize: 12,
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  pointerEvents: 'none',
                  flexDirection: 'column',
                }}
              >
                <div className="text-mono" style={{ fontSize: 24, fontWeight: 800, color: 'var(--t1)' }}>
                  {Math.round((distributionData[0].value / members.length) * 100)}%
                </div>
                <div className="text-xs">Active</div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 8 }}>
              {distributionData.map((d) => (
                <div key={d.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <span className="dot" style={{ background: d.color, width: 8, height: 8 }} />
                    <span className="text-sm" style={{ color: 'var(--t1)' }}>{d.name}</span>
                  </div>
                  <span className="text-mono" style={{ color: 'var(--t1)', fontWeight: 600 }}>{d.value}</span>
                </div>
              ))}
            </div>
          </Card>

        </div>

        {/* NGO grid + Live feed */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 14 }}>
          <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div>
                <div className="text-h2">NGOs at a glance</div>
                <div className="text-xs">Snapshot of all five organizations</div>
              </div>
              <Button variant="ghost" size="sm" rightIcon={<ArrowRight size={12} />}>View all</Button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
              {ngos.map((n) => (
                <div key={n.key} className={'ann-card ' + n.accentClass}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <NgoBadge ngo={n.key} />
                    <span className="text-xs">{n.founded}</span>
                  </div>
                  <div className="text-h3" style={{ marginTop: 12 }}>{n.fullName}</div>
                  <div className="text-xs" style={{ marginTop: 4 }}>{n.tagline}</div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-end',
                      marginTop: 14,
                    }}
                  >
                    <div>
                      <div className="text-xs">Members</div>
                      <div
                        className="text-mono"
                        style={{ fontSize: 22, fontWeight: 700, color: 'var(--t1)', letterSpacing: '-0.5px' }}
                      >
                        {n.members.toLocaleString()}
                      </div>
                    </div>
                    <span className="text-xs text-accent">View →</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <div>
                <div className="text-h2">Live feed</div>
                <div className="text-xs">Across all NGOs</div>
              </div>
              <span className="badge badge-green">
                <span className="dot dot-green" /> LIVE
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {feed.map((item, i) => (
                <div key={item.id} className="card-sm" style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <span
                    className="dot"
                    style={{
                      background: ['#E8408A', '#4F6EF7', '#F2C94C', '#1A8C8C', '#9B6BF7'][i % 5],
                      marginTop: 6,
                      width: 8,
                      height: 8,
                    }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="text-sm" style={{ color: 'var(--t1)' }}>{item.text}</div>
                    <div className="text-xs" style={{ marginTop: 2 }}>{item.at}</div>
                  </div>
                  <NgoBadge ngo={item.ngo} />
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

function Legendish({
  color,
  label,
  value,
  delta,
  up,
}: {
  color: string;
  label: string;
  value: string;
  delta: string;
  up?: boolean;
}) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <span style={{ width: 8, height: 8, borderRadius: 999, background: color, display: 'inline-block' }} />
      <div>
        <div className="text-xs">{label}</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
          <span className="text-mono" style={{ fontSize: 17, fontWeight: 700, color: 'var(--t1)' }}>{value}</span>
          <span
            className={'badge ' + (up ? 'badge-green' : 'badge-red')}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 2 }}
          >
            {up ? <ArrowUpRight size={9} /> : <ArrowDownRight size={9} />}
            {delta}
          </span>
        </div>
      </div>
    </div>
  );
}
