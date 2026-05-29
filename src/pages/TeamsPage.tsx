import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Shield, ChevronRight } from 'lucide-react';
import { getTeams } from '../api/teams';
import LoadingState from '../components/ui/LoadingState';
import ErrorState from '../components/ui/ErrorState';
import PageHeader from '../components/ui/PageHeader';

export default function TeamsPage() {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['teams'],
    queryFn: getTeams,
  });

  if (isLoading) return <LoadingState />;
  if (error) return <ErrorState message={(error as Error).message} onRetry={refetch} />;

  return (
    <div>
      <PageHeader title="Teams" subtitle={`${data?.length ?? 0} teams`} />

      {!data?.length ? (
        <p className="py-16 text-center text-slate-500">No teams found.</p>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((team) => (
            <Link
              key={team.id}
              to={`/teams/${team.id}`}
              className="group card flex items-center justify-between p-4 transition-all duration-200 hover:scale-[1.01]"
            >
              <div className="flex items-center gap-3">
                {team.logo ? (
                  <img src={team.logo} alt={team.name} className="h-10 w-10 rounded-lg object-contain" />
                ) : (
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl"
                    style={{ background: 'rgba(96,165,250,0.12)', border: '1px solid rgba(96,165,250,0.25)' }}
                  >
                    <Shield className="h-5 w-5 text-blue-400" />
                  </div>
                )}
                <div>
                  <p className="font-bold text-white" style={{ lineHeight: 1.2 }}>{team.name}</p>
                  {team.city && <p className="mt-0.5 text-xs text-slate-400">{team.city}</p>}
                  {team.foundedYear && (
                    <p className="text-[10px] text-slate-500">Est. {team.foundedYear}</p>
                  )}
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-slate-600 transition-colors group-hover:text-green-400" />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
