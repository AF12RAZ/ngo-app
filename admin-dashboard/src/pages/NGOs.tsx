import { Link } from 'react-router-dom';
import { Users, Calendar, FolderClosed, ArrowUpRight } from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { NgoBadge } from '../components/ui/Badge';
import { ngos, activities, cases } from '../lib/mockData';

export default function NGOs() {
  return (
    <AppShell title="NGOs" subtitle="Five organizations under your governance">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', gap: 8 }}>
          <span className="chip active">All NGOs</span>
          <span className="chip">Active forms</span>
          <span className="chip">Missing forms</span>
          <span className="chip">High volume</span>
        </div>

        <div className="bento-grid">
          {ngos.map((n) => (
            <NgoCard key={n.key} ngo={n} />
          ))}
        </div>
      </div>
    </AppShell>
  );
}

function NgoCard({ ngo }: { ngo: (typeof ngos)[number] }) {
  const ngoActivities = activities.filter((a) => a.ngo === ngo.key).length;
  const ngoCases = cases.filter((c) => c.ngo === ngo.key).length;

  return (
    <Link to={`/ngos/${ngo.key}`} className="bento-card">
      <header className="bento-card__header">
        <NgoBadge ngo={ngo.key} />
        <span
          className="text-xs"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
        >
          {ngo.activeForm ? (
            <>
              <span style={{ color: 'var(--suc)' }}>●</span> Form active
            </>
          ) : (
            <>
              <span style={{ color: 'var(--dng)' }}>●</span> Form missing
            </>
          )}
        </span>
      </header>

      <div>
        <p className="bento-card__quote">{ngo.fullName}</p>
        <p className="bento-card__sub">{ngo.tagline}</p>

        <div className="bento-meta" style={{ marginTop: 14 }}>
          <span className="bento-meta__item">
            <Users size={12} /> {ngo.members.toLocaleString()} members
          </span>
          <span className="bento-meta__item">
            <Calendar size={12} /> {ngoActivities} activities
          </span>
          <span className="bento-meta__item">
            <FolderClosed size={12} /> {ngoCases} cases
          </span>
        </div>
      </div>

      <footer className="bento-card__footer">
        <div className="avatar avatar-sm">{ngo.shortName.slice(0, 2)}</div>
        <div style={{ minWidth: 0 }}>
          <cite className="bento-card__cite">Founded {ngo.founded}</cite>
          <span className="bento-card__role">{ngo.shortName}</span>
        </div>
        <span
          className="text-xs text-accent"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
        >
          Manage <ArrowUpRight size={12} />
        </span>
      </footer>
    </Link>
  );
}
