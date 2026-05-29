import type { ReactNode } from 'react';

interface StatCardProps {
  label: string;
  value: ReactNode;
  icon?: ReactNode;
  subLabel?: string;
  accent?: 'green' | 'gold' | 'live' | 'blue' | 'purple';
}

const accentConfig: Record<
  NonNullable<StatCardProps['accent']>,
  { text: string; border: string; glow: string; iconBg: string }
> = {
  green:  { text: '#10B981', border: 'rgba(16,185,129,0.25)',  glow: 'rgba(16,185,129,0.08)',  iconBg: 'rgba(16,185,129,0.15)'  },
  gold:   { text: '#F59E0B', border: 'rgba(245,158,11,0.25)',  glow: 'rgba(245,158,11,0.08)',  iconBg: 'rgba(245,158,11,0.15)'  },
  live:   { text: '#EF4444', border: 'rgba(239,68,68,0.35)',   glow: 'rgba(239,68,68,0.1)',    iconBg: 'rgba(239,68,68,0.15)'   },
  blue:   { text: '#60A5FA', border: 'rgba(96,165,250,0.25)',  glow: 'rgba(96,165,250,0.08)',  iconBg: 'rgba(96,165,250,0.15)'  },
  purple: { text: '#A78BFA', border: 'rgba(167,139,250,0.25)', glow: 'rgba(167,139,250,0.08)', iconBg: 'rgba(167,139,250,0.15)' },
};

export default function StatCard({ label, value, icon, subLabel, accent = 'green' }: StatCardProps) {
  const cfg = accentConfig[accent];

  return (
    <div
      className="relative overflow-hidden rounded-xl p-4 transition-all duration-200 hover:scale-[1.01]"
      style={{
        background: '#141E2E',
        border: `1px solid ${cfg.border}`,
        boxShadow: `0 4px 24px rgba(0,0,0,0.3), 0 0 0 1px ${cfg.border}`,
      }}
    >
      {/* Background glow */}
      <div
        className="pointer-events-none absolute inset-0 rounded-xl"
        style={{ background: `radial-gradient(circle at top right, ${cfg.glow} 0%, transparent 60%)` }}
      />

      <div className="relative flex items-start justify-between gap-2">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">{label}</p>
        {icon && (
          <div className="rounded-lg p-1.5" style={{ background: cfg.iconBg }}>
            <span style={{ color: cfg.text }}>{icon}</span>
          </div>
        )}
      </div>

      <p
        className="relative mt-3 text-3xl font-extrabold tabular"
        style={{ color: cfg.text }}
      >
        {value}
      </p>

      {subLabel && (
        <p className="relative mt-1 truncate text-xs text-slate-400">{subLabel}</p>
      )}
    </div>
  );
}
