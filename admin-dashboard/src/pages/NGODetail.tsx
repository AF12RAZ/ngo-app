import { useState, useRef, DragEvent } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Upload, FileText, Download, Trash2, History, ArrowLeft, Copy, Building2 } from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { NgoBadge } from '../components/ui/Badge';
import { Empty } from '../components/ui/Empty';
import { ngos, members, activities, cases, NgoKey } from '../lib/mockData';

type Tab = 'overview' | 'form' | 'payment' | 'members' | 'activities' | 'cases';

export default function NGODetail() {
  const { key } = useParams<{ key: NgoKey }>();
  const ngo = ngos.find((n) => n.key === key);
  const [tab, setTab] = useState<Tab>('overview');

  if (!ngo) {
    return (
      <AppShell title="NGO not found">
        <Empty title="NGO not found" description="The NGO you are looking for does not exist." />
      </AppShell>
    );
  }

  const tabs: { value: Tab; label: string }[] = [
    { value: 'overview', label: 'Overview' },
    { value: 'form', label: 'Membership Form' },
    { value: 'payment', label: 'Payment' },
    { value: 'members', label: 'Members' },
    { value: 'activities', label: 'Activities' },
    { value: 'cases', label: 'Cases' },
  ];

  return (
    <AppShell title={ngo.shortName} subtitle={ngo.fullName}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div>
          <Link to="/ngos" className="text-sm" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <ArrowLeft size={13} /> Back to NGOs
          </Link>
        </div>

        <Card className={ngo.accentClass}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
            <div style={{ flex: 1, minWidth: 280 }}>
              <NgoBadge ngo={ngo.key} />
              <div className="text-h1" style={{ marginTop: 12 }}>{ngo.fullName}</div>
              <div className="text-body" style={{ marginTop: 6 }}>{ngo.tagline}</div>
              <div className="text-sm" style={{ marginTop: 14, maxWidth: 760 }}>{ngo.description}</div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8, minWidth: 280 }}>
              <KeyVal label="Registration" value={ngo.registration} />
              <KeyVal label="Founded" value={ngo.founded} />
              <KeyVal label="Members" value={ngo.members.toLocaleString()} />
              <KeyVal label="Form" value={ngo.activeForm ? ngo.formVersion : 'Not set'} />
            </div>
          </div>
        </Card>

        <div className="nav-pill-group" style={{ alignSelf: 'flex-start' }}>
          {tabs.map((t) => (
            <button
              key={t.value}
              className={'nav-pill' + (tab === t.value ? ' active' : '')}
              onClick={() => setTab(t.value)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'overview' && <OverviewTab ngo={ngo} />}
        {tab === 'form' && <FormTab ngo={ngo} />}
        {tab === 'payment' && <PaymentTab ngo={ngo} />}
        {tab === 'members' && <MembersTab ngoKey={ngo.key} />}
        {tab === 'activities' && <ActivitiesTab ngoKey={ngo.key} />}
        {tab === 'cases' && <CasesTab ngoKey={ngo.key} />}
      </div>
    </AppShell>
  );
}

function KeyVal({ label, value }: { label: string; value: string }) {
  return (
    <div className="card-sm">
      <div className="text-label">{label}</div>
      <div className="text-h3" style={{ marginTop: 4 }}>{value}</div>
    </div>
  );
}

function OverviewTab({ ngo }: { ngo: typeof ngos[number] }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 14 }}>
      <Card>
        <div className="text-section">Mission</div>
        <div className="text-body" style={{ marginTop: 6 }}>{ngo.description}</div>

        <hr style={{ margin: '18px 0' }} />

        <div className="text-section">Vision</div>
        <div className="text-body" style={{ marginTop: 6 }}>
          To create a just and inclusive society where every individual has access to basic needs and
          equal opportunities, and lives with dignity.
        </div>

        <hr style={{ margin: '18px 0' }} />

        <div className="text-section">Do's and Don'ts</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 8 }}>
          <Card variant="sm">
            <div className="text-h3" style={{ color: 'var(--suc)' }}>✓ Do</div>
            <ul style={{ listStyle: 'none', padding: 0, marginTop: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <li className="text-sm">Act with honesty and transparency</li>
              <li className="text-sm">Respect every individual</li>
              <li className="text-sm">Maintain proper documentation</li>
              <li className="text-sm">Promote the mission positively</li>
            </ul>
          </Card>
          <Card variant="sm">
            <div className="text-h3" style={{ color: 'var(--dng)' }}>✗ Don't</div>
            <ul style={{ listStyle: 'none', padding: 0, marginTop: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <li className="text-sm">Misuse name or funds of the trust</li>
              <li className="text-sm">Engage in political activities</li>
              <li className="text-sm">Discriminate based on identity</li>
              <li className="text-sm">Use platform for personal gain</li>
            </ul>
          </Card>
        </div>
      </Card>

      <Card>
        <div className="text-h2">Key information</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12 }}>
          <Row label="Short name" value={ngo.shortName} />
          <Row label="Full name" value={ngo.fullName} />
          <Row label="Founded" value={ngo.founded} />
          <Row label="Registration no." value={ngo.registration} />
          <Row label="UPI ID" value={ngo.upi} />
          <Row label="Bank" value={ngo.bank} />
        </div>

        <hr style={{ margin: '18px 0' }} />

        <div className="text-h2">Form status</div>
        {ngo.activeForm ? (
          <div className="card-sm" style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="list-icon"><FileText size={14} /></div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="text-h3" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {ngo.activeForm}
              </div>
              <div className="text-xs">Version {ngo.formVersion} • {ngo.formUploadedAt}</div>
            </div>
          </div>
        ) : (
          <div className="card-sm" style={{ marginTop: 10 }}>
            <div className="text-sm" style={{ color: 'var(--dng)' }}>No active form. Upload a PDF in the Form tab.</div>
          </div>
        )}
      </Card>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
      <span className="text-label">{label}</span>
      <span className="text-sm" style={{ color: 'var(--t1)', textAlign: 'right' }}>{value}</span>
    </div>
  );
}

function FormTab({ ngo }: { ngo: typeof ngos[number] }) {
  const [drag, setDrag] = useState(false);
  const [uploaded, setUploaded] = useState<File | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFile(file: File | undefined) {
    if (!file) return;
    if (file.type !== 'application/pdf') {
      alert('Only PDF files are allowed.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      alert('File size must be 10 MB or smaller.');
      return;
    }
    setUploaded(file);
  }

  function onDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDrag(false);
    handleFile(e.dataTransfer.files?.[0]);
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 14 }}>
      <Card>
        <div className="text-h2">Membership Form (PDF)</div>
        <div className="text-sm" style={{ marginTop: 4 }}>
          Drop the official application PDF here. Members will be required to fill and submit this form.
        </div>

        <div
          onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
          onDragLeave={() => setDrag(false)}
          onDrop={onDrop}
          onClick={() => inputRef.current?.click()}
          style={{
            marginTop: 14,
            padding: 36,
            border: `1.5px dashed ${drag ? 'var(--bdf)' : 'var(--bdh)'}`,
            borderRadius: 'var(--r5)',
            textAlign: 'center',
            cursor: 'pointer',
            background: drag ? 'var(--prs)' : 'var(--s2)',
            transition: 'all var(--fast) var(--ease)',
          }}
        >
          <div className="icon-btn" style={{ width: 52, height: 52, borderRadius: 14, margin: '0 auto', marginBottom: 14 }}>
            <Upload size={20} />
          </div>
          <div className="text-h2">Drop a PDF here, or click to browse</div>
          <div className="text-sm" style={{ marginTop: 4 }}>
            Only PDF • Max 10 MB • Members see the active version automatically
          </div>
          <input
            ref={inputRef}
            type="file"
            accept="application/pdf"
            onChange={(e) => handleFile(e.target.files?.[0])}
            style={{ display: 'none' }}
          />

          {uploaded && (
            <div className="card-sm" style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 10, textAlign: 'left' }}>
              <div className="list-icon"><FileText size={14} /></div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="text-h3" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{uploaded.name}</div>
                <div className="text-xs">{(uploaded.size / 1024).toFixed(1)} KB • Ready to upload</div>
              </div>
              <Button size="sm" variant="primary">Upload</Button>
            </div>
          )}
        </div>

        <hr style={{ margin: '20px 0' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div className="text-h2">Active form</div>
            <div className="text-xs">This is the form members are filling now.</div>
          </div>
        </div>

        {ngo.activeForm ? (
          <div className="card-sm" style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 12 }}>
            <div className="list-icon" style={{ width: 40, height: 40, borderRadius: 12 }}>
              <FileText size={18} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="text-h3">{ngo.activeForm}</div>
              <div className="text-xs">Version {ngo.formVersion} • Uploaded {ngo.formUploadedAt}</div>
            </div>
            <Button size="sm" variant="ghost" leftIcon={<Download size={13} />}>Download</Button>
            <Button size="sm" variant="reject" leftIcon={<Trash2 size={13} />}>Remove</Button>
          </div>
        ) : (
          <Empty
            title="No active form"
            description="Upload a PDF above to set the active membership form."
            icon={<FileText size={20} />}
          />
        )}
      </Card>

      <Card>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <History size={14} style={{ color: 'var(--t2)' }} />
          <div className="text-h2">Version history</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12 }}>
          {[
            { ver: 'v3.2', date: '2026-04-20', by: 'Super Admin', active: true },
            { ver: 'v3.1', date: '2026-02-04', by: 'Super Admin' },
            { ver: 'v3.0', date: '2025-11-12', by: 'Super Admin' },
            { ver: 'v2.9', date: '2025-08-05', by: 'Super Admin' },
          ].map((v) => (
            <div key={v.ver} className="card-sm" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span className={v.active ? 'dot dot-green' : 'dot'} style={{ background: v.active ? 'var(--suc)' : 'var(--bdh)' }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="text-h3">{v.ver} {v.active && <span className="badge badge-green" style={{ marginLeft: 6 }}>ACTIVE</span>}</div>
                <div className="text-xs">{v.date} • by {v.by}</div>
              </div>
              <Button size="sm" variant="ghost" leftIcon={<Download size={12} />}>PDF</Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function PaymentTab({ ngo }: { ngo: typeof ngos[number] }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
      <Card>
        <div className="text-h2">Payment account</div>
        <div className="text-sm" style={{ marginTop: 4 }}>
          Members pay membership fees to this account. Update with care.
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 16 }}>
          <Field label="UPI ID" value={ngo.upi} />
          <Field label="Bank details" value={ngo.bank} />
          <Field label="Account holder" value={ngo.fullName} />
        </div>
      </Card>

      <Card>
        <div className="text-h2">QR code preview</div>
        <div className="text-sm" style={{ marginTop: 4 }}>
          Members scan this in the app to pay their membership fee.
        </div>

        <div
          style={{
            marginTop: 16,
            background: 'var(--s2)',
            border: '0.5px solid var(--bd)',
            borderRadius: 'var(--r5)',
            padding: 24,
            textAlign: 'center',
          }}
        >
          <div
            style={{
              width: 180,
              height: 180,
              background: '#FFFFFF',
              border: '0.5px solid var(--bd)',
              borderRadius: 14,
              margin: '0 auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#0A0D16',
              fontWeight: 700,
            }}
          >
            QR PREVIEW
          </div>
          <div className="text-sm" style={{ marginTop: 12 }}>{ngo.upi}</div>
          <Button size="sm" variant="ghost" leftIcon={<Copy size={12} />} style={{ marginTop: 10 }}>
            Copy UPI ID
          </Button>
        </div>
      </Card>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-label" style={{ marginBottom: 6 }}>{label}</div>
      <div className="input-with-icon">
        <Building2 className="input-icon" />
        <input className="input" defaultValue={value} />
      </div>
    </div>
  );
}

function MembersTab({ ngoKey }: { ngoKey: NgoKey }) {
  const list = members.filter((m) => m.ngo.includes(ngoKey));
  return (
    <Card>
      <div className="text-h2" style={{ marginBottom: 12 }}>Members ({list.length})</div>
      {list.length === 0 ? (
        <Empty title="No members yet" description="Members will appear here once approved." />
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>Member</th>
                <th>Phone</th>
                <th>State</th>
                <th>Joined</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {list.map((m) => (
                <tr key={m.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div className="avatar avatar-sm">{m.name.charAt(0)}</div>
                      <div>
                        <div style={{ color: 'var(--t1)' }}>{m.name}</div>
                        <div className="text-xs">{m.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="text-mono">{m.phone}</td>
                  <td>{m.state}</td>
                  <td>{m.joinedAt}</td>
                  <td>
                    <span className={'badge ' + (m.status === 'active' ? 'badge-green' : m.status === 'pending' ? 'badge-amber' : 'badge-red')}>
                      {m.status.toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}

function ActivitiesTab({ ngoKey }: { ngoKey: NgoKey }) {
  const list = activities.filter((a) => a.ngo === ngoKey);
  return (
    <Card>
      <div className="text-h2" style={{ marginBottom: 12 }}>Activities ({list.length})</div>
      {list.length === 0 ? (
        <Empty title="No activities" />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {list.map((a) => (
            <div key={a.id} className="card-sm" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div className="list-icon"><Building2 size={14} /></div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="text-h3">{a.title}</div>
                <div className="text-xs">{a.district}, {a.state} • {a.date}</div>
              </div>
              <span className={'badge ' + (a.status === 'upcoming' ? 'badge-blue' : a.status === 'ongoing' ? 'badge-amber' : 'badge-green')}>
                {a.status.toUpperCase()}
              </span>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}

function CasesTab({ ngoKey }: { ngoKey: NgoKey }) {
  const list = cases.filter((c) => c.ngo === ngoKey);
  return (
    <Card>
      <div className="text-h2" style={{ marginBottom: 12 }}>Cases ({list.length})</div>
      {list.length === 0 ? (
        <Empty title="No cases" />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {list.map((c) => (
            <div key={c.id} className="card-sm">
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                <div className="text-h3">{c.title}</div>
                <span className={'badge ' + (c.priority === 'high' ? 'badge-red' : c.priority === 'medium' ? 'badge-amber' : 'badge-blue')}>
                  {c.priority.toUpperCase()}
                </span>
              </div>
              <div className="text-xs" style={{ marginTop: 4 }}>{c.district}, {c.state} • {c.openedAt}</div>
              <div className="text-sm" style={{ marginTop: 6 }}>{c.summary}</div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
