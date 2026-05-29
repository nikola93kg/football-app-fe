import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Users, BarChart2, Clock, Flame, Shield, ChevronRight } from 'lucide-react';
import { getCompetitions } from '../api/competitions';
import { getCompetitionMatches, getCompetitionStandings, getTopScorers } from '../api/competitions';
import LoadingState from '../components/ui/LoadingState';
import ErrorState from '../components/ui/ErrorState';
import StandingsTable from '../components/league/StandingsTable';
import PlayerStatsTable from '../components/stats/PlayerStatsTable';
import DashboardHero from '../components/dashboard/DashboardHero';
import LiveMatchCard from '../components/dashboard/LiveMatchCard';
import FixtureDifficultyRating from '../components/league/FixtureDifficultyRating';
import type { MatchResponse } from '../types';

function isUpcoming(m: MatchResponse) { return m.status === 'SCHEDULED'; }
function isResult(m: MatchResponse) { return m.status === 'FINISHED'; }
function isLiveMatch(m: MatchResponse) { return m.status === 'LIVE' || m.status === 'HALF_TIME'; }

// ── Mini stat widget ──────────────────────────────────────────────
interface MiniStatProps {
  label: string;
  value: React.ReactNode;
  icon: React.ReactNode;
  color: string;
  bg: string;
  delay?: number;
}
function MiniStat({ label, value, icon, color, bg, delay = 0 }: MiniStatProps) {
  return (
    <div
      className="bento-card flex items-center gap-4 animate-slide-up"
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'both' }}
    >
      <div
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
        style={{ background: bg, color }}
      >
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-500">{label}</p>
        <p className="mt-0.5 text-2xl font-extrabold text-white leading-tight">{value}</p>
      </div>
    </div>
  );
}

// ── Section header ────────────────────────────────────────────────
function SectionHeader({ title, to, toLabel = 'View all' }: { title: string; to?: string; toLabel?: string }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2.5">
        <div className="neon-bar w-4 h-4 rounded-none" style={{ width: 4, height: 18 }} />
        <h2 className="text-base font-extrabold tracking-tight text-white">{title}</h2>
      </div>
      {to && (
        <Link
          to={to}
          className="flex items-center gap-1 text-xs font-semibold transition-colors hover:text-green-400"
          style={{ color: '#10B981' }}
        >
          {toLabel}
          <ChevronRight className="h-3 w-3" />
        </Link>
      )}
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────
export default function DashboardPage() {
  const { data: competitions, isLoading, error, refetch } = useQuery({
    queryKey: ['competitions'],
    queryFn: getCompetitions,
  });

  const featured = competitions?.find((c) => c.status === 'ACTIVE') ?? competitions?.[0];

  const { data: matches } = useQuery({
    queryKey: ['competition-matches', featured?.id],
    queryFn: () => getCompetitionMatches(featured!.id),
    enabled: !!featured,
  });

  const { data: standings } = useQuery({
    queryKey: ['competition-standings', featured?.id],
    queryFn: () => getCompetitionStandings(featured!.id),
    enabled: !!featured,
  });

  const { data: topScorers } = useQuery({
    queryKey: ['top-scorers', featured?.id],
    queryFn: () => getTopScorers(featured!.id),
    enabled: !!featured,
  });

  if (isLoading) return <LoadingState message="Loading league data…" />;
  if (error) return <ErrorState message={(error as Error).message} onRetry={refetch} />;
  if (!competitions?.length)
    return <p className="py-16 text-center text-slate-500">No competitions found.</p>;

  const liveMatches = matches?.filter(isLiveMatch) ?? [];
  const upcoming = matches?.filter(isUpcoming).slice(0, 5) ?? [];
  const results = matches?.filter(isResult).slice(-5).reverse() ?? [];
  const topScorer = topScorers?.[0];
  const topScorerName = topScorer?.playerName ?? topScorer?.player?.name ?? [topScorer?.player?.firstName, topScorer?.player?.lastName].filter(Boolean).join(' ');

  return (
    <div className="space-y-6 animate-fade-in">

      {/* ── HERO ── */}
      {featured && (
        <DashboardHero
          competition={featured}
          liveMatches={liveMatches}
          totalTeams={standings?.length ?? 0}
          topScorerName={topScorerName || undefined}
          topScorerGoals={topScorer?.goals}
        />
      )}

      {/* ── MINI STAT ROW ── */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <MiniStat
          label="Clubs"
          value={standings?.length ?? '–'}
          icon={<Shield className="h-5 w-5" />}
          color="#60A5FA"
          bg="rgba(96,165,250,0.12)"
          delay={0}
        />
        <MiniStat
          label="Live"
          value={liveMatches.length}
          icon={<span className="h-2 w-2 animate-pulse rounded-full bg-live inline-block" aria-hidden="true" />}
          color="#EF4444"
          bg="rgba(239,68,68,0.12)"
          delay={60}
        />
        <MiniStat
          label="Upcoming"
          value={upcoming.length}
          icon={<Clock className="h-5 w-5" />}
          color="#F59E0B"
          bg="rgba(245,158,11,0.12)"
          delay={120}
        />
        <MiniStat
          label="Top Goals"
          value={topScorer ? `${topScorer.goals}` : '–'}
          icon={<Flame className="h-5 w-5" />}
          color="#10B981"
          bg="rgba(16,185,129,0.12)"
          delay={180}
        />
      </div>

      {/* ── BENTO GRID ── */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">

        {/* Standings — wide */}
        <div className="lg:col-span-7 bento-card">
          <SectionHeader title="League Table" to={featured ? `/competitions/${featured.id}` : undefined} toLabel="Full table" />
          {standings ? (
            <StandingsTable standings={standings.slice(0, 10)} />
          ) : (
            <LoadingState rows={10} />
          )}
        </div>

        {/* Right column */}
        <div className="lg:col-span-5 flex flex-col gap-4">

          {/* Live matches */}
          {liveMatches.length > 0 && (
            <div
              className="rounded-2xl p-5"
              style={{
                background: 'linear-gradient(135deg, rgba(239,68,68,0.08) 0%, rgba(20,30,46,0.9) 60%)',
                border: '1px solid rgba(239,68,68,0.2)',
                boxShadow: '0 0 30px rgba(239,68,68,0.06)',
              }}
            >
              <SectionHeader title="Live Matches" />
              <div className="space-y-2">
                {liveMatches.map((m, i) => (
                  <LiveMatchCard key={m.id} match={m} index={i} />
                ))}
              </div>
            </div>
          )}

          {/* Latest results */}
          {results.length > 0 && (
            <div className="bento-card">
              <SectionHeader title="Results" to="/competitions" />
              <div className="space-y-2">
                {results.map((m, i) => (
                  <LiveMatchCard key={m.id} match={m} index={i} />
                ))}
              </div>
            </div>
          )}

          {/* Upcoming fixtures */}
          {upcoming.length > 0 && (
            <div className="bento-card">
              <SectionHeader title="Upcoming" />
              <div className="space-y-2">
                {upcoming.map((m, i) => (
                  <LiveMatchCard key={m.id} match={m} index={i} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── TOP SCORERS + COMPETITIONS ROW ── */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">

        {/* Top scorers */}
        {topScorers && topScorers.length > 0 && (
          <div className="bento-card lg:col-span-7">
            <SectionHeader
              title="Top Scorers"
              to={featured ? `/competitions/${featured.id}?tab=scorers` : undefined}
            />
            <PlayerStatsTable players={topScorers.slice(0, 7)} mode="goals" />
          </div>
        )}

        {/* Other competitions */}
        {competitions.length > 1 && (
          <div className="bento-card lg:col-span-5">
            <SectionHeader title="Competitions" to="/competitions" />
            <div className="space-y-2">
              {competitions.map((comp, i) => (
                <Link
                  key={comp.id}
                  to={`/competitions/${comp.id}`}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 transition-all duration-150 hover:scale-[1.01]"
                  style={{
                    background: featured?.id === comp.id ? 'rgba(16,185,129,0.1)' : 'rgba(27,38,64,0.5)',
                    border: featured?.id === comp.id ? '1px solid rgba(16,185,129,0.25)' : '1px solid rgba(255,255,255,0.04)',
                    animationDelay: `${i * 40}ms`,
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-8 w-8 items-center justify-center rounded-lg"
                      style={{ background: 'rgba(16,185,129,0.1)' }}
                    >
                      <BarChart2 className="h-4 w-4" style={{ color: '#10B981' }} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">{comp.name}</p>
                      {comp.country && <p className="text-[10px] text-slate-500">{comp.country}</p>}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {comp.status === 'ACTIVE' && (
                      <span className="h-1.5 w-1.5 rounded-full" style={{ background: '#10B981' }} />
                    )}
                    <ChevronRight className="h-4 w-4 text-slate-600" />
                  </div>
                </Link>
              ))}
            </div>
            <div className="mt-3">
              <Link
                to="/teams"
                className="flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition-colors hover:text-white"
                style={{
                  background: 'rgba(96,165,250,0.08)',
                  border: '1px solid rgba(96,165,250,0.15)',
                  color: '#60A5FA',
                }}
              >
                <Users className="h-4 w-4" />
                View All Teams
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* ── FIXTURE DIFFICULTY RATING ── */}
      {standings && standings.length > 0 && matches && matches.length > 0 && (
        <div className="bento-card">
          <SectionHeader
            title="Fixture Difficulty Rating"
            to={featured ? `/competitions/${featured.id}` : undefined}
            toLabel="Full schedule"
          />
          <FixtureDifficultyRating
            standings={standings}
            matches={matches}
            topN={10}
          />
        </div>
      )}
    </div>
  );
}

