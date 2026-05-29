import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  getCompetition,
  getCompetitionMatches,
  getCompetitionStandings,
  getCompetitionTeamStats,
  getCompetitionPlayerStats,
  getTopScorers,
  getTopAssists,
  getDiscipline,
} from '../api/competitions';
import LoadingState from '../components/ui/LoadingState';
import ErrorState from '../components/ui/ErrorState';
import PageHeader from '../components/ui/PageHeader';
import StandingsTable from '../components/league/StandingsTable';
import MatchList from '../components/match/MatchList';
import PlayerStatsTable from '../components/stats/PlayerStatsTable';
import type { CompetitionTeamStatsResponse } from '../types';

const TABS = [
  { id: 'standings', label: 'Standings' },
  { id: 'matches', label: 'Matches' },
  { id: 'team-stats', label: 'Team Stats' },
  { id: 'player-stats', label: 'Player Stats' },
  { id: 'scorers', label: 'Top Scorers' },
  { id: 'assists', label: 'Top Assists' },
  { id: 'discipline', label: 'Discipline' },
] as const;

type TabId = (typeof TABS)[number]['id'];

function TeamStatsTable({ rows }: { rows: CompetitionTeamStatsResponse[] }) {
  if (!rows.length) return <p className="py-8 text-center text-sm text-slate-500">No data.</p>;
  return (
    <div className="overflow-x-auto scrollbar-thin">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b text-[11px] font-semibold uppercase tracking-widest text-slate-500"
              style={{ borderColor: '#1E2D45' }}>
            <th className="pb-2.5 pr-3 text-left">Team</th>
            <th className="px-2 pb-2.5 text-center">M</th>
            <th className="px-2 pb-2.5 text-center">W</th>
            <th className="px-2 pb-2.5 text-center">D</th>
            <th className="px-2 pb-2.5 text-center">L</th>
            <th className="px-2 pb-2.5 text-center">GF</th>
            <th className="px-2 pb-2.5 text-center">GA</th>
            <th className="px-2 pb-2.5 text-center">CS</th>
            <th className="px-2 pb-2.5 text-center font-bold text-white">Pts</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.team.id} className="table-row-hover border-b" style={{ borderColor: '#1E2D45' }}>
              <td className="py-3 pr-3 font-semibold text-white">{row.team.shortName ?? row.team.name}</td>
              <td className="px-2 py-3 text-center text-slate-300 tabular">{row.matches}</td>
              <td className="px-2 py-3 text-center font-medium tabular" style={{ color: '#10B981' }}>{row.wins}</td>
              <td className="px-2 py-3 text-center text-slate-400 tabular">{row.draws}</td>
              <td className="px-2 py-3 text-center font-medium tabular" style={{ color: '#EF4444' }}>{row.losses}</td>
              <td className="px-2 py-3 text-center text-slate-300 tabular">{row.goalsScored}</td>
              <td className="px-2 py-3 text-center text-slate-300 tabular">{row.goalsConceded}</td>
              <td className="px-2 py-3 text-center text-blue-400 tabular">{row.cleanSheets}</td>
              <td className="px-2 py-3 text-center font-extrabold text-white tabular">{row.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function CompetitionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const competitionId = id ?? '';
  const [activeTab, setActiveTab] = useState<TabId>('standings');

  const { data: competition, isLoading, error, refetch } = useQuery({
    queryKey: ['competition', competitionId],
    queryFn: () => getCompetition(competitionId),
    enabled: !!competitionId,
  });

  const { data: standings } = useQuery({
    queryKey: ['competition-standings', competitionId],
    queryFn: () => getCompetitionStandings(competitionId),
    enabled: activeTab === 'standings' && !!competitionId,
  });

  const { data: matches } = useQuery({
    queryKey: ['competition-matches', competitionId],
    queryFn: () => getCompetitionMatches(competitionId),
    enabled: activeTab === 'matches' && !!competitionId,
  });

  const { data: teamStats } = useQuery({
    queryKey: ['competition-team-stats', competitionId],
    queryFn: () => getCompetitionTeamStats(competitionId),
    enabled: activeTab === 'team-stats' && !!competitionId,
  });

  const { data: playerStats } = useQuery({
    queryKey: ['competition-player-stats', competitionId],
    queryFn: () => getCompetitionPlayerStats(competitionId),
    enabled: activeTab === 'player-stats' && !!competitionId,
  });

  const { data: topScorers } = useQuery({
    queryKey: ['top-scorers', competitionId],
    queryFn: () => getTopScorers(competitionId),
    enabled: activeTab === 'scorers' && !!competitionId,
  });

  const { data: topAssists } = useQuery({
    queryKey: ['top-assists', competitionId],
    queryFn: () => getTopAssists(competitionId),
    enabled: activeTab === 'assists' && !!competitionId,
  });

  const { data: discipline } = useQuery({
    queryKey: ['discipline', competitionId],
    queryFn: () => getDiscipline(competitionId),
    enabled: activeTab === 'discipline' && !!competitionId,
  });

  if (isLoading) return <LoadingState />;
  if (error) return <ErrorState message={(error as Error).message} onRetry={refetch} />;

  return (
    <div>
      <PageHeader
        title={competition?.name ?? 'Competition'}
        subtitle={competition?.country}
        badge={
          competition?.status === 'ACTIVE' ? (
            <span
              className="rounded-full px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide"
              style={{ color: '#10B981', background: 'rgba(16,185,129,0.12)' }}
            >
              Active
            </span>
          ) : undefined
        }
      />

      {/* Tabs */}
      <div className="mb-6 flex gap-0.5 overflow-x-auto border-b pb-0 scrollbar-thin" style={{ borderColor: '#1E2D45' }}>
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="shrink-0 px-4 py-2.5 text-sm font-medium transition-all duration-150"
            style={
              activeTab === tab.id
                ? { color: '#10B981', borderBottom: '2px solid #10B981' }
                : { color: '#94A3B8', borderBottom: '2px solid transparent' }
            }
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="card p-4">
        {activeTab === 'standings' && (
          standings ? <StandingsTable standings={standings} /> : <LoadingState />
        )}
        {activeTab === 'matches' && (
          matches ? <MatchList matches={matches} /> : <LoadingState />
        )}
        {activeTab === 'team-stats' && (
          teamStats ? <TeamStatsTable rows={teamStats} /> : <LoadingState />
        )}
        {activeTab === 'player-stats' && (
          playerStats ? <PlayerStatsTable players={playerStats} mode="full" /> : <LoadingState />
        )}
        {activeTab === 'scorers' && (
          topScorers ? <PlayerStatsTable players={topScorers} mode="goals" /> : <LoadingState />
        )}
        {activeTab === 'assists' && (
          topAssists ? <PlayerStatsTable players={topAssists} mode="assists" /> : <LoadingState />
        )}
        {activeTab === 'discipline' && (
          discipline ? <PlayerStatsTable players={discipline} mode="discipline" /> : <LoadingState />
        )}
      </div>
    </div>
  );
}
