import { useState } from 'react';
import { Shirt } from 'lucide-react';
import type { CompetitionPlayerStatsResponse } from '../../types';
import PlayerModal, { type PlayerStats } from '../player/PlayerModal';

interface PlayerStatsTableProps {
  players: CompetitionPlayerStatsResponse[];
  mode?: 'goals' | 'assists' | 'discipline' | 'full';
}

// FPL position colors
const POS_COLORS: Record<string, { color: string; bg: string }> = {
  GK:  { color: '#F59E0B', bg: 'rgba(245,158,11,0.15)' },
  DEF: { color: '#3B82F6', bg: 'rgba(59,130,246,0.15)' },
  MID: { color: '#10B981', bg: 'rgba(16,185,129,0.15)' },
  FWD: { color: '#EF4444', bg: 'rgba(239,68,68,0.15)' },
};

function classifyPos(posStr?: string): string {
  const pos = (posStr ?? '').toUpperCase();
  if (pos.includes('GOAL') || pos === 'GK') return 'GK';
  if (pos.includes('DEFEND') || ['CB', 'LB', 'RB', 'WB', 'DEF'].some((x) => pos.includes(x))) return 'DEF';
  if (pos.includes('FORWARD') || pos.includes('STRIKER') || ['ST', 'CF', 'FW', 'FWD'].some((x) => pos.includes(x))) return 'FWD';
  return 'MID';
}

// Bar showing goals relative to leader
function GoalBar({ value, max }: { value: number; max: number }) {
  const pct = max > 0 ? Math.round((value / max) * 100) : 0;
  return (
    <div className="mt-1 h-1 w-full rounded-full" style={{ background: 'rgba(255,255,255,0.07)' }}>
      <div
        className="h-1 rounded-full transition-all duration-500"
        style={{ width: `${pct}%`, background: '#00C853' }}
      />
    </div>
  );
}

export default function PlayerStatsTable({ players, mode = 'goals' }: PlayerStatsTableProps) {
  const [selected, setSelected] = useState<CompetitionPlayerStatsResponse | null>(null);

  if (players.length === 0) {
    return <p className="py-8 text-center text-sm text-slate-500">No player stats available.</p>;
  }

  const showGoals = mode === 'goals' || mode === 'full';
  const showAssists = mode === 'assists' || mode === 'full';
  const showCards = mode === 'discipline' || mode === 'full';
  const showApps = mode === 'full';
  const maxGoals = showGoals ? Math.max(...players.map((p) => p.goals)) : 0;

  const selectedStats: PlayerStats | undefined = selected
    ? {
        goals: selected.goals,
        assists: selected.assists,
        appearances: selected.appearances,
        yellowCards: selected.yellowCards,
        redCards: selected.redCards,
        minutesPlayed: selected.minutesPlayed,
      }
    : undefined;

  return (
    <>
      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full text-sm">
          <thead>
            <tr
              className="border-b text-[11px] font-semibold uppercase tracking-widest text-slate-500"
              style={{ borderColor: '#1E2D45' }}
            >
              <th className="pb-2.5 pr-2 text-left">#</th>
              <th className="pb-2.5 pr-3 text-left">Player</th>
              <th className="pb-2.5 pr-3 text-left hidden sm:table-cell">Club</th>
              {showGoals    && <th className="px-2 pb-2.5 text-center">G</th>}
              {showAssists  && <th className="px-2 pb-2.5 text-center">A</th>}
              {showCards    && <><th className="px-2 pb-2.5 text-center">YC</th><th className="px-2 pb-2.5 text-center">RC</th></>}
              {showApps     && <th className="px-2 pb-2.5 text-center">Apps</th>}
            </tr>
          </thead>
          <tbody>
            {players.map((row, i) => {
              const posStr = row.player?.defaultPosition ?? row.player?.position ?? row.player?.positions?.[0];
              const posKey = classifyPos(posStr);
              const posMeta = POS_COLORS[posKey];
              const name =
                row.playerName ??
                row.player?.name ??
                [row.player?.firstName, row.player?.lastName].filter(Boolean).join(' ') ??
                '–';

              return (
                <tr
                  key={row.player.id}
                  className="table-row-hover cursor-pointer border-b"
                  style={{ borderColor: '#1E2D45' }}
                  onClick={() => setSelected(row)}
                >
                  {/* Rank */}
                  <td className="py-3 pr-2 text-slate-500 tabular text-[12px]">{i + 1}</td>

                  {/* Player — FPL card style */}
                  <td className="py-2.5 pr-3">
                    <div className="flex items-center gap-2.5">
                      {/* Mini shirt */}
                      <div
                        className="relative flex h-9 w-8 shrink-0 items-end justify-center rounded-md pb-0.5"
                        style={{ background: posMeta.bg, border: `1px solid ${posMeta.color}33` }}
                      >
                        <Shirt className="absolute top-1 h-6 w-6" style={{ color: posMeta.color, opacity: 0.9 }} />
                        {row.player?.jerseyNumber != null && (
                          <span className="relative z-10 text-[8px] font-extrabold text-white">
                            {row.player.jerseyNumber}
                          </span>
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-semibold text-white truncate max-w-[120px]">{name}</span>
                          <span
                            className="shrink-0 rounded-full px-1.5 py-px text-[9px] font-extrabold uppercase"
                            style={{ background: posMeta.bg, color: posMeta.color }}
                          >
                            {posKey}
                          </span>
                        </div>
                        {/* Goal bar for goals mode */}
                        {showGoals && mode === 'goals' && (
                          <GoalBar value={row.goals} max={maxGoals} />
                        )}
                      </div>
                    </div>
                  </td>

                  {/* Club */}
                  <td className="py-3 pr-3 text-slate-400 text-xs hidden sm:table-cell">
                    {row.teamName ?? row.team?.shortName ?? row.team?.name ?? '–'}
                  </td>

                  {showGoals && (
                    <td className="px-2 py-3 text-center font-extrabold tabular" style={{ color: '#00C853' }}>
                      {row.goals}
                    </td>
                  )}
                  {showAssists && (
                    <td className="px-2 py-3 text-center font-semibold text-blue-400 tabular">{row.assists}</td>
                  )}
                  {showCards && (
                    <>
                      <td className="px-2 py-3 text-center font-semibold text-yellow-400 tabular">{row.yellowCards}</td>
                      <td className="px-2 py-3 text-center font-semibold tabular" style={{ color: '#EF4444' }}>{row.redCards}</td>
                    </>
                  )}
                  {showApps && (
                    <td className="px-2 py-3 text-center text-slate-300 tabular">{row.appearances}</td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <PlayerModal
        player={selected?.player ?? null}
        stats={selectedStats}
        onClose={() => setSelected(null)}
      />
    </>
  );
}
