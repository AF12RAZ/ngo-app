import { useState } from 'react';
import { Search, Image, Check, X } from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { NgoBadge, StatusBadge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { applications, Application } from '../lib/mockData';

export default function Applications() {
  const [filter, setFilter] = useState<'all' | 'submitted' | 'payment_done' | 'approved' | 'rejected'>('all');
  const [search, setSearch] = useState('');
  const [preview, setPreview] = useState<Application | null>(null);

  const list = applications.filter((a) => {
    if (filter !== 'all' && a.status !== filter) return false;
    if (search && !(a.memberName.toLowerCase().includes(search.toLowerCase()) || a.txnId.includes(search))) return false;
    return true;
  });

  const counts = {
    all: applications.length,
    submitted: applications.filter((a) => a.status === 'submitted').length,
    payment_done: applications.filter((a) => a.status === 'payment_done').length,
    approved: applications.filter((a) => a.status === 'approved').length,
    rejected: applications.filter((a) => a.status === 'rejected').length,
  };

  return (
    <AppShell title="Applications & Payments" subtitle="Verify membership applications and payments">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Card>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {[
                { key: 'all', label: `All (${counts.all})` },
                { key: 'submitted', label: `Submitted (${counts.submitted})` },
                { key: 'payment_done', label: `Payment done (${counts.payment_done})` },
                { key: 'approved', label: `Approved (${counts.approved})` },
                { key: 'rejected', label: `Rejected (${counts.rejected})` },
              ].map((t) => (
                <span
                  key={t.key}
                  className={'chip' + (filter === t.key ? ' active' : '')}
                  onClick={() => setFilter(t.key as any)}
                >
                  {t.label}
                </span>
              ))}
            </div>
            <div className="input-with-icon" style={{ width: 280 }}>
              <Search className="input-icon" />
              <input
                className="input"
                placeholder="Search name or transaction ID"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ height: 38 }}
              />
            </div>
          </div>
        </Card>

        <Card style={{ padding: 0 }}>
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>Application</th>
                  <th>Member</th>
                  <th>NGO</th>
                  <th>Amount</th>
                  <th>Transaction</th>
                  <th>Submitted</th>
                  <th>Status</th>
                  <th>Proof</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {list.map((a) => (
                  <tr key={a.id}>
                    <td>{a.id}</td>
                    <td>
                      <div style={{ color: 'var(--t1)' }}>{a.memberName}</div>
                      <div className="text-xs">{a.memberId}</div>
                    </td>
                    <td><NgoBadge ngo={a.ngo} /></td>
                    <td className="text-mono" style={{ color: 'var(--t1)' }}>₹{a.amount.toLocaleString()}</td>
                    <td className="text-mono">{a.txnId}</td>
                    <td>{a.submittedAt}</td>
                    <td><StatusBadge status={a.status} /></td>
                    <td>
                      <button className="icon-btn" style={{ width: 30, height: 30, borderRadius: 9 }} onClick={() => setPreview(a)}>
                        <Image size={14} />
                      </button>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        {(a.status === 'submitted' || a.status === 'payment_done') ? (
                          <>
                            <Button variant="approve" size="sm" leftIcon={<Check size={12} />}>Approve</Button>
                            <Button variant="reject" size="sm" leftIcon={<X size={12} />}>Reject</Button>
                          </>
                        ) : (
                          <Button variant="ghost" size="sm">View</Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <Modal
        open={!!preview}
        onClose={() => setPreview(null)}
        title="Payment proof"
        width={520}
        footer={
          <>
            <Button variant="reject" leftIcon={<X size={13} />}>Reject</Button>
            <Button variant="approve" leftIcon={<Check size={13} />}>Approve</Button>
          </>
        }
      >
        {preview && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="card-sm">
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span className="text-label">Member</span>
                <span className="text-sm" style={{ color: 'var(--t1)' }}>{preview.memberName}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
                <span className="text-label">Amount</span>
                <span className="text-mono" style={{ color: 'var(--t1)' }}>₹{preview.amount.toLocaleString()}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
                <span className="text-label">Transaction</span>
                <span className="text-mono" style={{ color: 'var(--t1)' }}>{preview.txnId}</span>
              </div>
            </div>

            <div
              style={{
                background: 'var(--s2)',
                border: '0.5px solid var(--bd)',
                borderRadius: 'var(--r5)',
                padding: 24,
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  width: 220,
                  height: 320,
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
                PAYMENT PROOF<br />SCREENSHOT
              </div>
              <div className="text-xs" style={{ marginTop: 10 }}>Tap to enlarge • Verify with bank</div>
            </div>
          </div>
        )}
      </Modal>
    </AppShell>
  );
}
