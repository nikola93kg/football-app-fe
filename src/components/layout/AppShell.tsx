import { Outlet } from 'react-router-dom';
import TopNav from './TopNav';

export default function AppShell() {
  return (
    <div
      className="relative min-h-dvh overflow-x-hidden"
      style={{
        background: `
          radial-gradient(ellipse 80% 50% at 50% -10%, rgba(16,185,129,0.06) 0%, transparent 55%),
          radial-gradient(ellipse 60% 40% at 85% 85%, rgba(96,165,250,0.035) 0%, transparent 50%),
          #080E1A
        `,
      }}
    >
      {/* Single top green accent line — no fixed overlays */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, #10B981 50%, transparent)' }}
      />

      <TopNav />

      <main className="relative z-10 mx-auto max-w-7xl animate-fade-in px-4 py-6 sm:px-6 lg:px-8">
        <Outlet />
      </main>
    </div>
  );
}
