import { useState } from 'react';
import { Plus, Send, Bell } from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { StatusBadge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { notifications, ngos, states } from '../lib/mockData';

export default function Notifications() {
  const [open, setOpen] = useState(false);

  return (
    <AppShell title="Notifications" subtitle="Reach members with announcements and alerts">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
          <div className="text-h2">Sent & scheduled</div>
          <Button leftIcon={<Plus size={14} />} onClick={() => setOpen(true)}>Compose announcement</Button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 12 }}>
          {notifications.map((n) => (
            <Card key={n.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div className="list-icon"><Bell size={14} /></div>
                <StatusBadge status={n.status} />
              </div>
              <div className="text-h2" style={{ marginTop: 14 }}>{n.title}</div>
              <div className="text-sm" style={{ marginTop: 8 }}>{n.body}</div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: 14,
                  paddingTop: 12,
                  borderTop: '0.5px solid var(--bd)',
                }}
              >
                <div className="text-xs">{n.audience}</div>
                <div className="text-xs">{n.sentAt}</div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Compose announcement"
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>Save draft</Button>
            <Button leftIcon={<Send size={13} />}>Send now</Button>
          </>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <label className="text-label" style={{ display: 'block', marginBottom: 6 }}>Audience</label>
            <select className="input">
              <option>All members</option>
              {ngos.map((n) => (
                <option key={n.key}>{n.shortName} members only</option>
              ))}
            </select>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label className="text-label" style={{ display: 'block', marginBottom: 6 }}>State (optional)</label>
              <select className="input">
                <option>Any state</option>
                {states.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="text-label" style={{ display: 'block', marginBottom: 6 }}>District (optional)</label>
              <input className="input" placeholder="District" />
            </div>
          </div>
          <div>
            <label className="text-label" style={{ display: 'block', marginBottom: 6 }}>Title</label>
            <input className="input" placeholder="Notification title" />
          </div>
          <div>
            <label className="text-label" style={{ display: 'block', marginBottom: 6 }}>Body</label>
            <textarea className="input" placeholder="Write your message..." />
          </div>
        </div>
      </Modal>
    </AppShell>
  );
}
