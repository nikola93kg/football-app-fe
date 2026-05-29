import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getMatch, getMatchEvents } from '../api/matches';
import LoadingState from '../components/ui/LoadingState';
import ErrorState from '../components/ui/ErrorState';
import PageHeader from '../components/ui/PageHeader';
import MatchTimeline from '../components/match/MatchTimeline';
import type { MatchStatus } from '../types';

const LIVE_STATUSES: MatchStatus[] = ['LIVE', 'HALF_TIME'];

const statusStyles: Record<string, { color: string; bg: string; ring: string }> = {
  LIVE:      { color: '#EF4444', bg: 'rgba(239,68,68,0.12)',  ring: 'rgba(239,68,68,0.4)'  },
  HALF_TIME: { color: '#F97316', bg: 'rgba(249,115,22,0.12)', ring: 'rgba(249,115,22,0.4)' },
  FINISHED:  { color: '#94A3B8', bg: 'rgba(100,116,139,0.1)', ring: 'rgba(100,116,139,0.3)' },
  SCHEDULED: { color: '#60A5FA', bg: 'rgba(96,165,250,0.1)',  ring: 'rgba(96,165,250,0.3)'  },
  CANCELLED: { color: '#475569', bg: 'rgba(71,85,105,0.1)',   ring: 'rgba(71,85,105,0.25)' },
  POSTPONED: { color: '#FBBF24', bg: 'rgba(251,191,36,0.1)',  ring: 'rgba(251,191,36,0.3)' },
};

function formatMatchDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function MatchDetailPage() {
  const { id } = useParams<{ id: string }>();
  const matchId = Number(id);

  const isLive = (status: MatchStatus) => LIVE_STATUSES.includes(status);

  const {
    data: match,
    isLoading,
    error,
    refetch: refetchMatch,
  } = useQuery({
    queryKey: ['match', matchId],
    queryFn: () => getMatch(matchId),
    enabled: !isNaN(matchId),
    refetchInterval: (query) =>
      query.state.data && isLive(query.state.data.status) ? 5000 : false,
  });

  const { data: events, refetch: refetchEvents } = useQuery({
    queryKey: ['match-events', matchId],
    queryFn: () => getMatchEvents(matchId),
    enabled: !isNaN(matchId),
    refetchInterval: (_query) =>
      match && isLive(match.status) ? 5000 : false,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    refetchIntervalInBackground: true,
  });

  if (isLoading) return <LoadingState />;
  if (error || !match)
    return (
      <ErrorState
        message={(error as Error | null)?.message ?? 'Match not found.'}
        onRetry={() => { void refetchMatch(); void refetchEvents(); }}
      />
    );

  const liveNow = isLive(match.status);

  return (
    <div>
      <PageHeader
        title={`${match.homeTeam.name} vs ${match.awayTeam.name}`}
        subtitle={match.competitionName}
        badge={(() => {
          const s = statusStyles[match.status] ?? statusStyles.SCHEDULED;
          return (
            <span
              className="rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide"
              style={{ color: s.color, background: s.bg, border: `1px solid ${s.ring}` }}
            >
              {liveNow && match.minute ? `${match.minute}'` : match.status}
            </span>
          );
        })()}
      />

      {/* Scoreboard */}
      <div className="card mb-6 p-6">
        <p className="mb-3 text-center text-xs text-slate-500">{formatMatchDate(match.matchDate)}</p>
        {match.venue && (
          <p className="mb-3 text-center text-xs text-slate-500">{match.venue}</p>
        )}

        <div className="flex items-center justify-center gap-6 sm:gap-10">
          {/* Home team */}
          <div className="flex flex-1 flex-col items-end gap-1">
            <p className="text-right text-lg font-extrabold text-white sm:text-xl">
              {match.homeTeam.name}
            </p>
            {match.homeTeam.city && (
              <p className="text-xs text-slate-500">{match.homeTeam.city}</p>
            )}
          </div>

          {/* Score */}
          <div className="flex flex-col items-center">
            {(match.status === 'FINISHED' || liveNow) &&
            match.homeScore !== undefined &&
            match.awayScore !== undefined ? (
              <p
                className="score-display text-4xl font-extrabold"
                style={{ color: liveNow ? '#EF4444' : '#F1F5F9' }}
              >
                {match.homeScore} – {match.awayScore}
              </p>
            ) : (
              <p className="text-3xl font-bold text-slate-600">–</p>
            )}
            {match.roundName && (
              <p className="mt-1 text-xs text-slate-500">{match.roundName}</p>
            )}
          </div>

          {/* Away team */}
          <div className="flex flex-1 flex-col items-start gap-1">
            <p className="text-lg font-extrabold text-white sm:text-xl">{match.awayTeam.name}</p>
            {match.awayTeam.city && (
              <p className="text-xs text-slate-500">{match.awayTeam.city}</p>
            )}
          </div>
        </div>

        {liveNow && (
          <p className="mt-4 flex items-center justify-center gap-2 text-xs font-semibold" style={{ color: '#EF4444' }}>
            <span className="h-2 w-2 animate-pulse-slow rounded-full" style={{ background: '#EF4444' }} />
            Live — auto-refreshing every 5s
          </p>
        )}
      </div>

      {/* Event timeline */}
      <section className="card p-4">
        <h2 className="mb-4 font-bold text-white">Match Events</h2>
        <MatchTimeline events={events ?? []} match={match} />
      </section>
    </div>
  );
}
