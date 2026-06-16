import { useMemo, useState } from 'react';
import { Search, Filter, Download, MoreHorizontal, X, Phone, Mail, MapPin, Calendar } from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { NgoBadge, StatusBadge } from '../components/ui/Badge';
import { Drawer } from '../components/ui/Modal';
import { members, ngos, states, Member } from '../lib/mockData';

export default function Members() {
  const [search, setSearch] = useState('');
  const [ngoFilter, setNgoFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [stateFilter, setStateFilter] = useState<string>('all');
  const [selected, setSelected] = useState<Member | null>(null);
  const [checked, setChecked] = useState<Set<string>>(new Set());

  const filtered = useMemo(() => {
    return members.filter((m) => {
      if (search && !(m.name.toLowerCase().includes(search.toLowerCase()) || m.phone.includes(search) || m.id.toLowerCase().includes(search.toLowerCase()))) return false;
      if (ngoFilter !== 'all' && !m.ngo.includes(ngoFilter as any)) return false;
      if (statusFilter !== 'all' && m.status !== statusFilter) return false;
      if (stateFilter !== 'all' && m.state !== stateFilter) return false;
      return true;
    });
  }, [search, ngoFilter, statusFilter, stateFilter]);

  function toggle(id: string) {
    setChecked((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  return (
    <AppShell title="Members" subtitle={`${filtered.length} of ${members.length} members`}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Card>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
            <div className="input-with-icon" style={{ flex: 1, minWidth: 220 }}>
              <Search className="input-icon" />
              <input
                className="input"
                placeholder="Search by name, phone or member ID"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ height: 40 }}
              />
            </div>
            <select className="input" value={ngoFilter} onChange={(e) => setNgoFilter(e.target.value)} style={{ width: 140, height: 40 }}>
              <option value="all">All NGOs</option>
              {ngos.map((n) => (
                <option key={n.key} value={n.key}>{n.shortName}</option>
              ))}
            </select>
            <select className="input" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={{ width: 140, height: 40 }}>
              <option value="all">All status</option>
              <option value="active">Active</option>
              <option value="pending">Pending</option>
              <option value="rejected">Rejected</option>
              <option value="suspended">Suspended</option>
            </select>
            <select className="input" value={stateFilter} onChange={(e) => setStateFilter(e.target.value)} style={{ width: 160, height: 40 }}>
              <option value="all">All states</option>
              {states.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <Button variant="ghost" leftIcon={<Filter size={13} />}>More filters</Button>
            <Button variant="ghost" leftIcon={<Download size={13} />}>Export CSV</Button>
          </div>

          {checked.size > 0 && (
            <div
              className="card-sm"
              style={{
                marginTop: 12,
                background: 'var(--prs)',
                borderColor: 'rgba(79,110,247,0.35)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div className="text-sm" style={{ color: 'var(--t1)' }}>
                {checked.size} selected
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <Button variant="approve" size="sm">Approve</Button>
                <Button variant="reject" size="sm">Reject</Button>
                <Button variant="ghost" size="sm" onClick={() => setChecked(new Set())} leftIcon={<X size={13} />}>Clear</Button>
              </div>
            </div>
          )}
        </Card>

        <Card style={{ padding: 0 }}>
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th style={{ width: 40 }}></th>
                  <th>Member</th>
                  <th>NGO</th>
                  <th>Location</th>
                  <th>Joined</th>
                  <th>Status</th>
                  <th style={{ width: 40 }}></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((m) => (
                  <tr key={m.id} style={{ cursor: 'pointer' }} onClick={() => setSelected(m)}>
                    <td onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={checked.has(m.id)}
                        onChange={() => toggle(m.id)}
                        style={{ accentColor: 'var(--pri)' }}
                      />
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div className="avatar avatar-sm">{m.name.charAt(0)}</div>
                        <div>
                          <div style={{ color: 'var(--t1)' }}>{m.name}</div>
                          <div className="text-xs">{m.id} • {m.phone}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                        {m.ngo.map((n) => <NgoBadge key={n} ngo={n} />)}
                      </div>
                    </td>
                    <td>
                      <div>{m.district}</div>
                      <div className="text-xs">{m.state}</div>
                    </td>
                    <td>{m.joinedAt}</td>
                    <td><StatusBadge status={m.status} /></td>
                    <td onClick={(e) => e.stopPropagation()}>
                      <button className="icon-btn" style={{ width: 28, height: 28, borderRadius: 8 }}>
                        <MoreHorizontal size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <Drawer open={!!selected} onClose={() => setSelected(null)} title="Member details">
        {selected && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div className="avatar avatar-lg">{selected.name.charAt(0)}</div>
              <div>
                <div className="text-h1">{selected.name}</div>
                <div className="text-xs">{selected.id}</div>
                <div style={{ marginTop: 6 }}><StatusBadge status={selected.status} /></div>
              </div>
            </div>

            <Card variant="sm">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <Row icon={<Phone size={13} />} label="Phone" value={selected.phone} />
                <Row icon={<Mail size={13} />} label="Email" value={selected.email} />
                <Row icon={<MapPin size={13} />} label="Location" value={`${selected.district}, ${selected.state}`} />
                <Row icon={<Calendar size={13} />} label="Joined" value={selected.joinedAt} />
              </div>
            </Card>

            <div>
              <div className="text-section" style={{ marginBottom: 8 }}>NGO memberships</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {selected.ngo.map((n) => <NgoBadge key={n} ngo={n} />)}
              </div>
            </div>

            <div>
              <div className="text-section" style={{ marginBottom: 8 }}>Actions</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {selected.status === 'pending' && (
                  <>
                    <Button variant="approve">Approve membership</Button>
                    <Button variant="reject">Reject</Button>
                  </>
                )}
                {selected.status === 'active' && (
                  <>
                    <Button variant="outline">Renew membership</Button>
                    <Button variant="reject">Suspend</Button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </Drawer>
    </AppShell>
  );
}

function Row({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div className="text-label" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
        {icon}
        {label}
      </div>
      <div className="text-sm" style={{ color: 'var(--t1)' }}>{value}</div>
    </div>
  );
}
