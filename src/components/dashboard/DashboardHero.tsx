import { Link } from 'react-router-dom';
import { Trophy, Zap, ChevronRight, Flame } from 'lucide-react';
import type { CSSProperties } from 'react';
import type { CompetitionResponse, MatchResponse } from '../../types';

interface DashboardHeroProps {
  competition: CompetitionResponse;
  liveMatches: MatchResponse[];
  totalTeams: number;
  topScorerName?: string;
  topScorerGoals?: number;
}

/** Floating CSS-only football ball */
function Ball({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <div className={`ball-particle ${className ?? ''}`} style={style} aria-hidden="true">
      <div
        className="absolute inset-0 rounded-full opacity-40"
        style={{
          background: `
            radial-gradient(circle at 50% 50%, rgba(0,0,0,0.25) 0%, transparent 40%),
            radial-gradient(circle at 25% 25%, rgba(0,0,0,0.3) 0%, transparent 20%),
            radial-gradient(circle at 75% 30%, rgba(0,0,0,0.3) 0%, transparent 20%),
            radial-gradient(circle at 60% 75%, rgba(0,0,0,0.3) 0%, transparent 20%)
          `,
        }}
      />
    </div>
  );
}

export default function DashboardHero({
  competition,
  liveMatches,
  totalTeams,
  topScorerName,
  topScorerGoals,
}: DashboardHeroProps) {
  const isLive = liveMatches.length > 0;
  const firstLive = liveMatches[0];

  return (
    <div
      className="hero-pitch min-h-[260px] p-6 sm:p-8"
      style={{
        background: 'linear-gradient(160deg, #060d1a 0%, #091525 45%, #0b1c32 100%)',
        boxShadow: '0 0 60px rgba(16,185,129,0.08), 0 1px 0 rgba(255,255,255,0.05) inset',
        zIndex: 0,
      }}
    >
      {/* SVG pitch markings */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.055]"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Outer border */}
        <rect x="5%" y="8%" width="90%" height="84%" fill="none" stroke="white" strokeWidth="1" />
        {/* Halfway line */}
        <line x1="50%" y1="8%" x2="50%" y2="92%" stroke="white" strokeWidth="1" />
        {/* Centre circle */}
        <circle cx="50%" cy="50%" r="15%" fill="none" stroke="white" strokeWidth="1" />
        {/* Centre spot */}
        <circle cx="50%" cy="50%" r="1%" fill="white" opacity="0.6" />
        {/* Left penalty box */}
        <rect x="5%" y="26%" width="16%" height="48%" fill="none" stroke="white" strokeWidth="0.8" />
        {/* Right penalty box */}
        <rect x="79%" y="26%" width="16%" height="48%" fill="none" stroke="white" strokeWidth="0.8" />
        {/* Left goal box */}
        <rect x="5%" y="37%" width="6%" height="26%" fill="none" stroke="white" strokeWidth="0.8" />
        {/* Right goal box */}
        <rect x="89%" y="37%" width="6%" height="26%" fill="none" stroke="white" strokeWidth="0.8" />
        {/* Left penalty arc */}
        <path d="M 21% 38% A 10% 10% 0 0 1 21% 62%" fill="none" stroke="white" strokeWidth="0.8" />
        {/* Right penalty arc */}
        <path d="M 79% 38% A 10% 10% 0 0 0 79% 62%" fill="none" stroke="white" strokeWidth="0.8" />
      </svg>

      {/* Green pitch glow at bottom */}
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2"
        style={{
          width: '60%',
          height: '80px',
          background: 'radial-gradient(ellipse, rgba(16,185,129,0.14) 0%, transparent 70%)',
        }}
      />

      {/* Floating balls */}
      <Ball className="animate-float-1" style={{ top: '10%', left: '3%', width: 20, height: 20 }} />
      <Ball className="animate-float-2" style={{ top: '65%', left: '10%', width: 28, height: 28, opacity: 0.07 }} />
      <Ball className="animate-float-3" style={{ top: '15%', right: '6%', width: 36, height: 36, opacity: 0.06 }} />
      <Ball className="animate-float-1" style={{ bottom: '12%', right: '18%', width: 16, height: 16, opacity: 0.08 }} />


      {/* Content (above pseudo-elements) */}
      <div className="relative z-10 flex flex-col gap-6">
        {/* Top row: competition badge + live indicator */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className="flex h-12 w-12 items-center justify-center rounded-2xl"
              style={{
                background: 'linear-gradient(135deg, rgba(16,185,129,0.25) 0%, rgba(5,150,105,0.15) 100%)',
                border: '1px solid rgba(16,185,129,0.3)',
                boxShadow: '0 0 20px rgba(16,185,129,0.2)',
              }}
            >
              <Trophy className="h-6 w-6" style={{ color: '#10B981' }} />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-500">
                Featured Competition
              </p>
              <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                {competition.name}
              </h1>
              {competition.country && (
                <p className="text-sm text-slate-400">{competition.country}</p>
              )}
            </div>
          </div>

          {/* Live match bubble OR season status */}
          {isLive && firstLive ? (
            <div
              className="flex flex-col gap-1 rounded-2xl p-4"
              style={{
                background: 'rgba(239,68,68,0.12)',
                border: '1px solid rgba(239,68,68,0.3)',
                backdropFilter: 'blur(8px)',
                minWidth: 200,
              }}
            >
              <div className="flex items-center gap-2">
                <span
                  className="h-2 w-2 animate-pulse rounded-full"
                  style={{ background: '#EF4444', boxShadow: '0 0 6px #EF4444' }}
                />
                <span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: '#EF4444' }}>
                  Live Now
                </span>
                {firstLive.minute && (
                  <span className="ml-auto text-[11px] font-bold text-slate-400">
                    {firstLive.minute}'
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="font-bold text-white truncate text-sm">
                  {firstLive.homeTeam.shortName ?? firstLive.homeTeam.name}
                </span>
                <span
                  className="shrink-0 rounded-lg px-2.5 py-1 font-mono text-lg font-extrabold tabular"
                  style={{ color: '#EF4444', background: 'rgba(239,68,68,0.12)' }}
                >
                  {firstLive.homeScore ?? 0} – {firstLive.awayScore ?? 0}
                </span>
                <span className="font-bold text-white truncate text-sm text-right">
                  {firstLive.awayTeam.shortName ?? firstLive.awayTeam.name}
                </span>
              </div>
              {liveMatches.length > 1 && (
                <p className="text-[10px] text-slate-500 text-center">
                  +{liveMatches.length - 1} more live
                </p>
              )}
            </div>
          ) : (
            <div
              className="flex items-center gap-2 rounded-2xl px-4 py-3"
              style={{
                background: 'rgba(16,185,129,0.1)',
                border: '1px solid rgba(16,185,129,0.2)',
              }}
            >
              <Zap className="h-4 w-4" style={{ color: '#10B981' }} />
              <span className="text-sm font-semibold" style={{ color: '#10B981' }}>
                Season Active
              </span>
            </div>
          )}
        </div>

        {/* Neon bar */}
        <div className="neon-bar w-24" />

        {/* Bottom row: quick stats inline */}
        <div className="flex flex-wrap gap-6">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-slate-500">Teams</p>
            <p className="mt-0.5 text-2xl font-extrabold text-white">{totalTeams}</p>
          </div>
          {topScorerGoals !== undefined && topScorerName && (
            <div>
              <div className="flex items-center gap-1">
                <Flame className="h-3 w-3" style={{ color: '#F59E0B' }} />
                <p className="text-[11px] uppercase tracking-widest text-slate-500">Top Scorer</p>
              </div>
              <p className="mt-0.5 text-lg font-bold text-white">{topScorerName}</p>
              <p className="text-sm font-semibold" style={{ color: '#F59E0B' }}>{topScorerGoals} goals</p>
            </div>
          )}
          <div className="ml-auto flex items-end">
            <Link
              to={`/competitions/${competition.id}`}
              className="flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-bold text-white transition-all duration-150 hover:scale-[1.03] active:scale-[0.97]"
              style={{
                background: 'linear-gradient(135deg, #059669 0%, #10B981 100%)',
                boxShadow: '0 0 20px rgba(16,185,129,0.35)',
              }}
            >
              View League
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
