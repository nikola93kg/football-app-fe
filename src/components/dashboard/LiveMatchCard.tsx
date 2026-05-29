import { Link } from 'react-router-dom';
import type { MatchResponse } from '../../types';

interface LiveMatchCardProps {
  match: MatchResponse;
  index?: number;
}

const statusLabel: Record<string, string> = {
  LIVE: 'LIVE',
  HALF_TIME: 'HT',
  FINISHED: 'FT',
  SCHEDULED: 'Soon',
};

export default function LiveMatchCard({ match, index = 0 }: LiveMatchCardProps) {
  const isLive = match.status === 'LIVE' || match.status === 'HALF_TIME';
  const isFinished = match.status === 'FINISHED';

  return (
    <Link
      to={`/matches/${match.id}`}
      className="block animate-slide-up"
      style={{ animationDelay: `${index * 60}ms`, animationFillMode: 'both' }}
    >
      <div
        className="group relative overflow-hidden rounded-2xl p-4 transition-all duration-200 hover:scale-[1.02]"
        style={{
          background: isLive
            ? 'linear-gradient(135deg, rgba(239,68,68,0.1) 0%, rgba(20,30,46,0.95) 60%)'
            : 'linear-gradient(135deg, rgba(27,38,64,0.9) 0%, rgba(20,30,46,0.95) 100%)',
          border: isLive
            ? '1px solid rgba(239,68,68,0.3)'
            : '1px solid rgba(255,255,255,0.06)',
          boxShadow: isLive
            ? '0 0 20px rgba(239,68,68,0.1), 0 4px 20px rgba(0,0,0,0.4)'
            : '0 4px 20px rgba(0,0,0,0.35)',
        }}
      >
        {/* Live shimmer bar */}
        {isLive && (
          <div
            className="absolute left-0 top-0 h-0.5 w-full"
            style={{ background: 'linear-gradient(90deg, transparent, #EF4444, transparent)', animation: 'shimmer 2s infinite', backgroundSize: '200% 100%' }}
          />
        )}

        <div className="flex items-center justify-between gap-3">
          {/* Status pill */}
          <div
            className="shrink-0 rounded-lg px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-widest"
            style={
              isLive
                ? { color: '#EF4444', background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)' }
                : isFinished
                  ? { color: '#64748B', background: 'rgba(100,116,139,0.1)', border: '1px solid rgba(100,116,139,0.15)' }
                  : { color: '#60A5FA', background: 'rgba(96,165,250,0.1)', border: '1px solid rgba(96,165,250,0.2)' }
            }
          >
            {isLive && match.minute ? `${match.minute}'` : statusLabel[match.status] ?? match.status}
          </div>

          {/* Teams + score */}
          <div className="flex flex-1 items-center justify-between gap-2 min-w-0">
            <div className="flex flex-col gap-0.5 min-w-0">
              <p className="truncate text-sm font-bold text-white">
                {match.homeTeam.shortName ?? match.homeTeam.name}
              </p>
              <p className="truncate text-sm font-bold text-slate-300">
                {match.awayTeam.shortName ?? match.awayTeam.name}
              </p>
            </div>

            {/* Score or time */}
            {(isLive || isFinished) &&
              match.homeScore !== undefined &&
              match.awayScore !== undefined ? (
              <div className="flex flex-col items-end gap-0.5 shrink-0">
                <span
                  className="text-xl font-extrabold tabular leading-none"
                  style={{ color: isLive ? '#EF4444' : '#F1F5F9' }}
                >
                  {match.homeScore}
                </span>
                <span
                  className="text-xl font-extrabold tabular leading-none"
                  style={{ color: isLive ? '#EF4444' : '#F1F5F9' }}
                >
                  {match.awayScore}
                </span>
              </div>
            ) : (
              <div className="shrink-0 text-right">
                <p className="text-sm font-semibold text-slate-300">
                  {new Date(match.matchDate).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
                </p>
                <p className="text-[10px] text-slate-500">
                  {new Date(match.matchDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
