import type { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  badge?: ReactNode;
}

export default function PageHeader({ title, subtitle, actions, badge }: PageHeaderProps) {
  return (
    <div className="mb-6">
      {/* Accent bar */}
      <div
        className="mb-4 h-0.5 w-12 rounded-full"
        style={{ background: 'linear-gradient(90deg, #10B981, #059669)' }}
      />
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">{title}</h1>
            {badge}
          </div>
          {subtitle && (
            <p className="mt-1 text-sm font-medium text-slate-400">{subtitle}</p>
          )}
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>
    </div>
  );
}
