import { useState } from 'react';
import { Plus, MapPin, Calendar as CalendarIcon, ArrowUpRight } from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge, NgoBadge, StatusBadge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { cases, ngos, states } from '../lib/mockData';

type CaseItem = (typeof cases)[number];

export default function Cases() {
  const [filter, setFilter] = useState<'all' | 'open' | 'in_progress' | 'closed'>('all');
  const [open, setOpen] = useState(false);

  const list = cases.filter((c) => filter === 'all' || c.status === filter);

  return (
    <AppShell title="Cases" subtitle="Active and closed cases across NGOs">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Card>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 12,
            }}
          >
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {(['all', 'open', 'in_progress', 'closed'] as const).map((f) => (
                <span
                  key={f}
                  className={'chip' + (filter === f ? ' active' : '')}
                  onClick={() => setFilter(f)}
                >
                  {f.replace('_', ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
                </span>
              ))}
            </div>
            <Button leftIcon={<Plus size={14} />} onClick={() => setOpen(true)}>
              New case
            </Button>
          </div>
        </Card>

        <div className="bento-grid">
          {list.map((c) => (
            <CaseCard key={c.id} caseItem={c} />
          ))}
        </div>
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Create new case"
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button>Publish case</Button>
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
                <option key={n.key}>
                  {n.shortName} — {n.fullName}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-label" style={{ display: 'block', marginBottom: 6 }}>
              Title
            </label>
            <input className="input" placeholder="Case title" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label className="text-label" style={{ display: 'block', marginBottom: 6 }}>
                Priority
              </label>
              <select className="input">
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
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
            <input className="input" placeholder="District" />
          </div>
          <div>
            <label className="text-label" style={{ display: 'block', marginBottom: 6 }}>
              Summary
            </label>
            <textarea className="input" placeholder="Brief case summary..." />
          </div>
        </div>
      </Modal>
    </AppShell>
  );
}

function CaseCard({ caseItem }: { caseItem: CaseItem }) {
  return (
    <button type="button" className="bento-card" style={{ border: 0, textAlign: 'left' }}>
      <header className="bento-card__header">
        <NgoBadge ngo={caseItem.ngo} />
        <div style={{ display: 'flex', gap: 6 }}>
          <Badge tone={caseItem.priority === 'high' ? 'red' : caseItem.priority === 'medium' ? 'amber' : 'blue'}>
            {caseItem.priority.toUpperCase()}
          </Badge>
          <StatusBadge status={caseItem.status} />
        </div>
      </header>

      <div>
        <p className="bento-card__quote">{caseItem.title}</p>
        <p className="bento-card__sub">{caseItem.summary}</p>

        <div className="bento-meta" style={{ marginTop: 14 }}>
          <span className="bento-meta__item">
            <MapPin size={12} /> {caseItem.district}, {caseItem.state}
          </span>
          <span className="bento-meta__item">
            <CalendarIcon size={12} /> Opened {caseItem.openedAt}
          </span>
        </div>
      </div>

      <footer className="bento-card__footer">
        <div className="avatar avatar-sm">{caseItem.id.slice(-2)}</div>
        <div style={{ minWidth: 0 }}>
          <cite className="bento-card__cite">Case {caseItem.id}</cite>
          <span className="bento-card__role">Case file</span>
        </div>
        <span
          className="text-xs text-accent"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
        >
          Timeline <ArrowUpRight size={12} />
        </span>
      </footer>
    </button>
  );
}
