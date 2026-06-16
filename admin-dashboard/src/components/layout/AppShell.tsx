import { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

interface AppShellProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
}

export function AppShell({ children, title, subtitle }: AppShellProps) {
  return (
    <div className="app-shell" style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg)' }}>
      <Sidebar />
      <main
        className="app-shell__main"
        style={{
          flex: 1,
          minWidth: 0,
          display: 'flex',
          flexDirection: 'column',
          marginLeft: 'var(--sidebar-rail-collapsed)',
        }}
      >
        <Topbar title={title} subtitle={subtitle} />
        <div style={{ padding: '28px', flex: 1 }}>{children}</div>
      </main>
    </div>
  );
}
