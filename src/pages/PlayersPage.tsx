import { useQuery } from '@tanstack/react-query';
import { getPlayers } from '../api/players';
import LoadingState from '../components/ui/LoadingState';
import ErrorState from '../components/ui/ErrorState';
import PageHeader from '../components/ui/PageHeader';

export default function PlayersPage() {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['players'],
    queryFn: getPlayers,
  });

  if (isLoading) return <LoadingState />;
  if (error) return <ErrorState message={(error as Error).message} onRetry={refetch} />;

  return (
    <div>
      <PageHeader title="Players" subtitle={`${data?.length ?? 0} players`} />

      {!data?.length ? (
        <p className="py-16 text-center text-gray-400">No players found.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-gray-800 bg-gray-900">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-800 text-xs uppercase tracking-wide text-gray-500">
                <th className="px-4 py-3 text-left">Name</th>
                <th className="px-4 py-3 text-left">Position</th>
                <th className="px-4 py-3 text-left">Team</th>
                <th className="px-4 py-3 text-left">Nationality</th>
                <th className="px-4 py-3 text-center">#</th>
              </tr>
            </thead>
            <tbody>
              {data.map((p) => (
                <tr
                  key={p.id}
                  className="border-b border-gray-800/50 hover:bg-gray-800/40 transition-colors"
                >
                  <td className="px-4 py-2.5 font-medium text-white">
                    {p.name ?? [p.firstName, p.lastName].filter(Boolean).join(' ') ?? '–'}
                  </td>
                  <td className="px-4 py-2.5 text-gray-400">{p.defaultPosition ?? p.position ?? '–'}</td>
                  <td className="px-4 py-2.5 text-gray-400">{p.teamName ?? '–'}</td>
                  <td className="px-4 py-2.5 text-gray-400">{p.nationality ?? '–'}</td>
                  <td className="px-4 py-2.5 text-center text-gray-500">
                    {p.jerseyNumber ?? '–'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
