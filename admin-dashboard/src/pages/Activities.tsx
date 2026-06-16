import { useState } from 'react';
import {
  Plus,
  Calendar as CalendarIcon,
  MapPin,
  AlertTriangle,
  Image as ImageIcon,
  ArrowUpRight,
} from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { NgoBadge, StatusBadge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { activities, ngos, states } from '../lib/mockData';

type Activity = (typeof activities)[number];

export default function Activities() {
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'ongoing' | 'completed'>('all');
  const [view, setView] = useState<'list' | 'calendar'>('list');
  const [open, setOpen] = useState(false);
  const [duplicate, setDuplicate] = useState(false);

  const list = activities.filter((a) => filter === 'all' || a.status === filter);

  return (
    <AppShell title="Activities" subtitle="Field activities across NGOs">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Card>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 12,
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {(['all', 'upcoming', 'ongoing', 'completed'] as const).map((f) => (
                <span
                  key={f}
                  className={'chip' + (filter === f ? ' active' : '')}
                  onClick={() => setFilter(f)}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              <div className="nav-pill-group">
                <button
                  className={'nav-pill' + (view === 'list' ? ' active' : '')}
                  onClick={() => setView('list')}
                >
                  List
                </button>
                <button
                  className={'nav-pill' + (view === 'calendar' ? ' active' : '')}
                  onClick={() => setView('calendar')}
                >
                  Calendar
                </button>
              </div>
              <Button leftIcon={<Plus size={14} />} onClick={() => setOpen(true)}>
                Create activity
              </Button>
            </div>
          </div>
        </Card>

        {view === 'list' ? (
          <div className="bento-grid">
            {list.map((a) => (
              <ActivityCard key={a.id} activity={a} />
            ))}
          </div>
        ) : (
          <Card>
            <div className="text-h2">May 2026</div>
            <div className="text-sm">Calendar visualization placeholder</div>
            <div
              style={{
                marginTop: 14,
                display: 'grid',
                gridTemplateColumns: 'repeat(7, 1fr)',
                gap: 6,
              }}
            >
              {Array.from({ length: 31 }).map((_, i) => {
                const day = i + 1;
                const acts = activities.filter(
                  (a) => new Date(a.date).getDate() === day,
                );
                return (
                  <div
                    key={i}
                    className="card-sm"
                    style={{
                      minHeight: 92,
                      padding: 10,
                      background: acts.length > 0 ? 'var(--prs)' : 'var(--s2)',
                    }}
                  >
                    <div className="text-label">{day}</div>
                    {acts.map((a) => (
                      <div
                        key={a.id}
                        className="text-xs"
                        style={{ marginTop: 4, color: 'var(--prl)' }}
                      >
                        {a.title.slice(0, 16)}
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          </Card>
        )}
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Create new activity"
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button>Create activity</Button>
          </>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <label className="text-label" style={{ display: 'block', marginBottom: 6 }}>
              NGO
            </label>
            <select className="input">
              {ngos.map((n) => (
                <option key={n.key} value={n.key}>
                  {n.shortName} — {n.fullName}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-label" style={{ display: 'block', marginBottom: 6 }}>
              Title
            </label>
            <input
              className="input"
              placeholder="e.g. Free Medical Camp"
              onChange={(e) => setDuplicate(e.target.value.toLowerCase().includes('camp'))}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label className="text-label" style={{ display: 'block', marginBottom: 6 }}>
                Date
              </label>
              <input className="input" type="date" />
            </div>
            <div>
              <label className="text-label" style={{ display: 'block', marginBottom: 6 }}>
                State
              </label>
              <select className="input">
                {states.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="text-label" style={{ display: 'block', marginBottom: 6 }}>
              District
            </label>
            <input className="input" placeholder="e.g. Hyderabad" />
          </div>

          <div>
            <label className="text-label" style={{ display: 'block', marginBottom: 6 }}>
              Description
            </label>
            <textarea className="input" placeholder="Activity details..." />
          </div>

          {duplicate && (
            <div
              className="card-sm"
              style={{
                background: 'var(--wrnb)',
                borderColor: 'rgba(196,122,26,0.35)',
                display: 'flex',
                gap: 10,
              }}
            >
              <AlertTriangle size={16} style={{ color: 'var(--wrn)', flexShrink: 0, marginTop: 2 }} />
              <div>
                <div className="text-h3" style={{ color: 'var(--wrn)' }}>
                  Possible duplicate detected
                </div>
                <div className="text-xs">
                  A similar activity exists for this NGO + location + date. Review before creating.
                </div>
              </div>
            </div>
          )}
        </div>
      </Modal>
    </AppShell>
  );
}

function ActivityCard({ activity }: { activity: Activity }) {
  return (
    <button type="button" className="bento-card" style={{ border: 0, textAlign: 'left' }}>
      <header className="bento-card__header">
        <NgoBadge ngo={activity.ngo} />
        <StatusBadge status={activity.status} />
      </header>

      <div>
        <p className="bento-card__quote">{activity.title}</p>
        <p className="bento-card__sub">{activity.description}</p>

        <div className="bento-meta" style={{ marginTop: 14 }}>
          <span className="bento-meta__item">
            <CalendarIcon size={12} /> {activity.date}
          </span>
          <span className="bento-meta__item">
            <MapPin size={12} /> {activity.district}, {activity.state}
          </span>
          {activity.photos > 0 && (
            <span className="bento-meta__item">
              <ImageIcon size={12} /> {activity.photos} photos
            </span>
          )}
        </div>
      </div>

      <footer className="bento-card__footer">
        <div className="avatar avatar-sm">
          {activity.createdBy
            .split(' ')
            .map((p) => p[0])
            .join('')
            .slice(0, 2)
            .toUpperCase()}
        </div>
        <div style={{ minWidth: 0 }}>
          <cite className="bento-card__cite">{activity.createdBy}</cite>
          <span className="bento-card__role">Activity lead</span>
        </div>
        <span
          className="text-xs text-accent"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
        >
          View <ArrowUpRight size={12} />
        </span>
      </footer>
    </button>
  );
}
