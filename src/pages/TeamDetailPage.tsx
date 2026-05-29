import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getTeam, getTeamPlayers } from '../api/teams';
import LoadingState from '../components/ui/LoadingState';
import ErrorState from '../components/ui/ErrorState';
import PageHeader from '../components/ui/PageHeader';
import StatCard from '../components/ui/StatCard';
import PitchFormation from '../components/team/PitchFormation';
import { Users, MapPin, Calendar, LayoutGrid, List } from 'lucide-react';
import { formatPlayerPositions } from '../utils/formatHelpers';
import type { PlayerResponse } from '../types';

function formatPosition(p: PlayerResponse): string {
  if (p.defaultPosition) return p.defaultPosition;
  if (p.positions?.length) return formatPlayerPositions(p.positions);
  if (p.position) return p.position;
  return '–';
}

// ── Position badge colors ─────────────────────────────────────────
const POS_COLORS: Record<string, { color: string; bg: string }> = {
  GK:  { color: '#F59E0B', bg: 'rgba(245,158,11,0.15)' },
  DEF: { color: '#3B82F6', bg: 'rgba(59,130,246,0.15)' },
  MID: { color: '#10B981', bg: 'rgba(16,185,129,0.15)' },
  FWD: { color: '#EF4444', bg: 'rgba(239,68,68,0.15)' },
};

function getPosGroup(p: PlayerResponse): string {
  const pos = (p.defaultPosition ?? p.position ?? p.positions?.[0] ?? '').toUpperCase();
  if (pos.includes('GOAL') || pos === 'GK') return 'GK';
  if (pos.includes('DEFEND') || ['CB', 'LB', 'RB', 'WB', 'DEF'].some((x) => pos.includes(x))) return 'DEF';
  if (pos.includes('FORWARD') || pos.includes('STRIKER') || ['ST', 'CF', 'FW', 'FWD'].some((x) => pos.includes(x))) return 'FWD';
  return 'MID';
}

export default function TeamDetailPage() {
  const { id } = useParams<{ id: string }>();
  const teamId = id ?? '';
  const [view, setView] = useState<'pitch' | 'list'>('pitch');

  const { data: team, isLoading, error, refetch } = useQuery({
    queryKey: ['team', teamId],
    queryFn: () => getTeam(teamId),
    enabled: !!teamId,
  });

  const { data: squadFromEndpoint } = useQuery({
    queryKey: ['team-players', teamId],
    queryFn: () => getTeamPlayers(teamId),
    enabled: !!teamId,
  });

  const players = squadFromEndpoint ?? team?.listOfPlayers ?? [];

  if (isLoading) return <LoadingState />;
  if (error || !team)
    return <ErrorState message={(error as Error | null)?.message ?? 'Team not found.'} onRetry={refetch} />;

  return (
    <div className="space-y-6">
      <PageHeader title={team.name} subtitle={team.country} />

      {/* Info cards */}
      {(team.shortName || team.city || team.foundedYear) && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {team.shortName && (
            <StatCard label="Short name" value={team.shortName} icon={<Users className="h-5 w-5" />} accent="blue" />
          )}
          {team.city && (
            <StatCard label="City" value={team.city} icon={<MapPin className="h-5 w-5" />} accent="purple" />
          )}
          {team.foundedYear && (
            <StatCard label="Founded" value={team.foundedYear} icon={<Calendar className="h-5 w-5" />} accent="gold" />
          )}
        </div>
      )}

      {/* Squad section */}
      <section className="card p-4">
        {/* Header + view toggle */}
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="font-extrabold text-white">
              Squad
              {players.length > 0 && (
                <span className="ml-2 text-sm font-normal text-slate-400">({players.length})</span>
              )}
            </h2>
            <p className="mt-0.5 text-[11px] text-slate-500">Click a player to view details</p>
          </div>

          {/* Toggle buttons — FPL style */}
          <div
            className="flex rounded-xl p-1 gap-1"
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.07)' }}
          >
            <button
              onClick={() => setView('pitch')}
              className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all"
              style={
                view === 'pitch'
                  ? { background: '#10B981', color: '#000' }
                  : { color: '#64748B' }
              }
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Pitch
            </button>
            <button
              onClick={() => setView('list')}
              className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all"
              style={
                view === 'list'
                  ? { background: 'rgba(255,255,255,0.1)', color: '#fff' }
                  : { color: '#64748B' }
              }
            >
              <List className="h-3.5 w-3.5" />
              List
            </button>
          </div>
        </div>

        {/* ── PITCH VIEW ── */}
        {view === 'pitch' && <PitchFormation players={players} />}

        {/* ── LIST VIEW ── */}
        {view === 'list' && (
          players.length === 0 ? (
            <p className="py-6 text-center text-sm text-slate-500">No players registered.</p>
          ) : (
            <div className="overflow-x-auto scrollbar-thin">
              <table className="w-full text-sm">
                <thead>
                  <tr
                    className="border-b text-[11px] font-semibold uppercase tracking-widest text-slate-500"
                    style={{ borderColor: '#1E2D45' }}
                  >
                    <th className="pb-2.5 pr-3 text-center">#</th>
                    <th className="pb-2.5 pr-3 text-left">Name</th>
                    <th className="pb-2.5 pr-3 text-left">Position</th>
                    <th className="pb-2.5 text-center">Age</th>
                  </tr>
                </thead>
                <tbody>
                  {players.map((p) => {
                    const posKey = getPosGroup(p);
                    const posMeta = POS_COLORS[posKey] ?? POS_COLORS.MID;
                    return (
                      <tr
                        key={p.id}
                        className="table-row-hover border-b"
                        style={{ borderColor: '#1E2D45' }}
                      >
                        <td className="py-3 pr-3 text-center font-mono text-sm font-medium text-slate-400">
                          {p.jerseyNumber ?? '–'}
                        </td>
                        <td className="py-3 pr-3 font-semibold text-white">
                          {p.name ?? [p.firstName, p.lastName].filter(Boolean).join(' ') ?? '–'}
                        </td>
                        <td className="py-3 pr-3">
                          <span
                            className="rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase"
                            style={{ background: posMeta.bg, color: posMeta.color }}
                          >
                            {posKey}
                          </span>
                          <span className="ml-1.5 text-xs text-slate-500">{formatPosition(p)}</span>
                        </td>
                        <td className="py-3 text-center text-slate-400 tabular">{p.age ?? '–'}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )
        )}
      </section>
    </div>
  );
}
