import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Trophy, ChevronRight } from 'lucide-react';
import { getCompetitions } from '../api/competitions';
import LoadingState from '../components/ui/LoadingState';
import ErrorState from '../components/ui/ErrorState';
import PageHeader from '../components/ui/PageHeader';

const statusConfig: Record<string, { label: string; color: string; bg: string }> = {
  ACTIVE:    { label: 'Active',    color: '#10B981', bg: 'rgba(16,185,129,0.12)' },
  INACTIVE:  { label: 'Inactive',  color: '#64748B', bg: 'rgba(100,116,139,0.1)' },
  COMPLETED: { label: 'Completed', color: '#60A5FA', bg: 'rgba(96,165,250,0.1)'  },
};

export default function CompetitionsPage() {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['competitions'],
    queryFn: getCompetitions,
  });

  if (isLoading) return <LoadingState />;
  if (error) return <ErrorState message={(error as Error).message} onRetry={refetch} />;

  return (
    <div>
      <PageHeader title="Competitions" subtitle={`${data?.length ?? 0} competitions`} />

      {!data?.length ? (
        <p className="py-16 text-center text-slate-500">No competitions found.</p>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((comp) => {
            const cfg = statusConfig[comp.status] ?? statusConfig.INACTIVE;
            return (
              <Link
                key={comp.id}
                to={`/competitions/${comp.id}`}
                className="group card flex items-center justify-between p-4 transition-all duration-200 hover:scale-[1.01]"
                style={{ '--hover-border': '#10B981' } as React.CSSProperties}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl"
                    style={{ background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.25)' }}
                  >
                    <Trophy className="h-5 w-5" style={{ color: '#10B981' }} />
                  </div>
                  <div>
                    <p className="font-bold text-white transition-colors" style={{ lineHeight: 1.2 }}>
                      {comp.name}
                    </p>
                    {comp.country && (
                      <p className="mt-0.5 text-xs text-slate-400">{comp.country}</p>
                    )}
                    <span
                      className="mt-1.5 inline-block rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide"
                      style={{ color: cfg.color, background: cfg.bg }}
                    >
                      {cfg.label}
                    </span>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-slate-600 transition-colors group-hover:text-green-400" />
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
