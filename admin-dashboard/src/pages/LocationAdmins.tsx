import { useState } from 'react';
import { Plus, Search, Trash2, ShieldCheck, MapPin, Phone } from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { NgoBadge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { locationAdmins, ngos, states } from '../lib/mockData';

export default function LocationAdmins() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');

  const list = locationAdmins.filter((la) =>
    !search ||
    la.name.toLowerCase().includes(search.toLowerCase()) ||
    la.phone.includes(search) ||
    la.district.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <AppShell title="Location Admins" subtitle="Delegate authority across states and districts">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
            <div className="input-with-icon" style={{ flex: 1, minWidth: 260, maxWidth: 360 }}>
              <Search className="input-icon" />
              <input
                className="input"
                placeholder="Search admins by name, phone, or district"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ height: 40 }}
              />
            </div>
            <Button leftIcon={<Plus size={14} />} onClick={() => setOpen(true)}>Assign location admin</Button>
          </div>
        </Card>

        <Card style={{ padding: 0 }}>
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>Admin</th>
                  <th>NGO</th>
                  <th>Location</th>
                  <th>Phone</th>
                  <th>Assigned</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {list.map((la) => (
                  <tr key={la.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div className="avatar avatar-sm">{la.name.charAt(0)}</div>
                        <div>
                          <div style={{ color: 'var(--t1)' }}>{la.name}</div>
                          <div className="text-xs">{la.id}</div>
                        </div>
                      </div>
                    </td>
                    <td><NgoBadge ngo={la.ngo} /></td>
                    <td>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        <MapPin size={12} style={{ color: 'var(--t3)' }} />
                        {la.district}, {la.state}
                      </div>
                    </td>
                    <td className="text-mono">
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        <Phone size={12} style={{ color: 'var(--t3)' }} />
                        {la.phone}
                      </div>
                    </td>
                    <td>{la.assignedAt}</td>
                    <td>
                      <Button variant="reject" size="sm" leftIcon={<Trash2 size={12} />}>Revoke</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Assign location admin"
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button leftIcon={<ShieldCheck size={13} />}>Assign admin</Button>
          </>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <label className="text-label" style={{ display: 'block', marginBottom: 6 }}>Member phone number</label>
            <div className="input-with-icon">
              <Phone className="input-icon" />
              <input className="input" placeholder="+91 ..." />
            </div>
            <div className="text-xs" style={{ marginTop: 6 }}>
              Search for an existing member by phone number.
            </div>
          </div>
          <div>
            <label className="text-label" style={{ display: 'block', marginBottom: 6 }}>NGO</label>
            <select className="input">
              {ngos.map((n) => <option key={n.key}>{n.shortName} — {n.fullName}</option>)}
            </select>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label className="text-label" style={{ display: 'block', marginBottom: 6 }}>State</label>
              <select className="input">
                {states.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="text-label" style={{ display: 'block', marginBottom: 6 }}>District</label>
              <input className="input" placeholder="District" />
            </div>
          </div>
        </div>
      </Modal>
    </AppShell>
  );
}
