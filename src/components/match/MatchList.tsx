import { Link } from 'react-router-dom';
import type { MatchResponse } from '../../types';

interface MatchListProps {
  matches: MatchResponse[];
  showCompetition?: boolean;
}

const statusConfig: Record<string, { label: string; color: string; bg: string; ring: string }> = {
  LIVE:      { label: 'LIVE',  color: '#EF4444', bg: 'rgba(239,68,68,0.12)',  ring: 'rgba(239,68,68,0.35)' },
  HALF_TIME: { label: 'HT',   color: '#F97316', bg: 'rgba(249,115,22,0.12)', ring: 'rgba(249,115,22,0.35)' },
  FINISHED:  { label: 'FT',   color: '#64748B', bg: 'rgba(100,116,139,0.1)', ring: 'rgba(100,116,139,0.2)' },
  SCHEDULED: { label: 'SCH',  color: '#60A5FA', bg: 'rgba(96,165,250,0.1)',  ring: 'rgba(96,165,250,0.25)' },
  CANCELLED: { label: 'CAN',  color: '#475569', bg: 'rgba(71,85,105,0.1)',   ring: 'rgba(71,85,105,0.2)'  },
  POSTPONED: { label: 'PPD',  color: '#FBBF24', bg: 'rgba(251,191,36,0.1)',  ring: 'rgba(251,191,36,0.25)' },
};

function formatTime(dateStr: string): string {
  return new Date(dateStr).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

export default function MatchList({ matches, showCompetition = false }: MatchListProps) {
  if (matches.length === 0) {
    return <p className="py-8 text-center text-sm text-slate-500">No matches available.</p>;
  }

  return (
    <div className="divide-y" style={{ borderColor: '#1E2D45' }}>
      {matches.map((match) => {
        const cfg = statusConfig[match.status] ?? statusConfig.SCHEDULED;
        const isLive = match.status === 'LIVE' || match.status === 'HALF_TIME';
        const hasScore = match.homeScore !== undefined && match.awayScore !== undefined;
        const isFinished = match.status === 'FINISHED';

        return (
          <Link
            key={match.id}
            to={`/matches/${match.id}`}
            className="flex items-center gap-3 rounded-lg px-2 py-3 transition-all duration-150 hover:scale-[1.005]"
            style={{
              '--tw-ring-color': cfg.ring,
            } as React.CSSProperties}
          >
            {/* Status badge */}
            <div
              className="min-w-[44px] rounded-md px-1.5 py-1 text-center"
              style={{ background: cfg.bg, border: `1px solid ${cfg.ring}` }}
            >
              <p className="text-[11px] font-bold" style={{ color: cfg.color }}>
                {isLive && match.minute ? `${match.minute}'` : cfg.label}
              </p>
              {isLive && <div className="mx-auto mt-0.5 h-1 w-1 animate-pulse-slow rounded-full" style={{ background: cfg.color }} />}
            </div>

            {/* Teams + competition */}
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              {showCompetition && match.competitionName && (
                <span className="truncate text-[10px] font-medium uppercase tracking-wide text-slate-500">
                  {match.competitionName}
                </span>
              )}
              <div className="flex items-center gap-2 text-sm">
                <span className={`truncate font-semibold ${isLive ? 'text-white' : 'text-slate-200'}`}>
                  {match.homeTeam.shortName ?? match.homeTeam.name}
                </span>
                <span className="shrink-0 text-slate-600">–</span>
                <span className={`truncate font-semibold ${isLive ? 'text-white' : 'text-slate-200'}`}>
                  {match.awayTeam.shortName ?? match.awayTeam.name}
                </span>
              </div>
              {match.roundName && (
                <span className="text-[10px] text-slate-500">{match.roundName}</span>
              )}
            </div>

            {/* Score / time */}
            <div className="shrink-0 text-right">
              {(isLive || isFinished) && hasScore ? (
                <span
                  className="text-lg font-extrabold tabular"
                  style={{ color: isLive ? '#EF4444' : '#F1F5F9' }}
                >
                  {match.homeScore} – {match.awayScore}
                </span>
              ) : (
                <div>
                  <p className="text-sm font-semibold text-slate-300">{formatTime(match.matchDate)}</p>
                  <p className="text-[10px] text-slate-500">{formatDate(match.matchDate)}</p>
                </div>
              )}
            </div>
          </Link>
        );
      })}
    </div>
  );
}
