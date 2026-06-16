import { ReactNode } from 'react';
import { Inbox } from 'lucide-react';

interface EmptyProps {
  title?: string;
  description?: string;
  action?: ReactNode;
  icon?: ReactNode;
}

export function Empty({
  title = 'Nothing here yet',
  description = 'New items will appear here.',
  action,
  icon,
}: EmptyProps) {
  return (
    <div
      style={{
        padding: '60px 20px',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8,
      }}
    >
      <div className="icon-btn" style={{ width: 48, height: 48, borderRadius: 14 }}>
        {icon || <Inbox size={20} />}
      </div>
      <div className="text-h3" style={{ marginTop: 6 }}>{title}</div>
      <div className="text-sm" style={{ maxWidth: 360 }}>{description}</div>
      {action && <div style={{ marginTop: 12 }}>{action}</div>}
    </div>
  );
}
