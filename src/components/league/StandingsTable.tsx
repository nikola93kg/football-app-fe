import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import type { StandingResponse } from '../../types';

interface StandingsTableProps {
  standings: StandingResponse[];
  highlightTeamId?: number;
  /** Map of teamId → previous position (for rank change arrows) */
  previousPositions?: Record<number | string, number>;
}

function RankChange({ current, previous }: { current: number; previous?: number }) {
  if (previous == null || previous === current) {
    return <Minus className="h-3 w-3" style={{ color: '#475569' }} />;
  }
  if (previous > current) {
    // moved up (lower number = higher rank)
    return <TrendingUp className="h-3 w-3" style={{ color: '#10B981' }} />;
  }
  return <TrendingDown className="h-3 w-3" style={{ color: '#EF4444' }} />;
}

const formColors: Record<string, string> = {
  W: '#10B981',
  D: '#64748B',
  L: '#EF4444',
};

function positionColor(pos: number, total: number): string {
  if (pos <= 4) return '#60A5FA';         // Champions League / top 4
  if (pos <= 6) return '#F59E0B';         // Europa League
  if (pos >= total - 2) return '#EF4444'; // Relegation
  return 'transparent';
}

export default function StandingsTable({ standings, highlightTeamId, previousPositions }: StandingsTableProps) {
  if (standings.length === 0) {
    return <p className="py-8 text-center text-sm text-slate-500">No standings available.</p>;
  }

  const total = standings.length;

  return (
    <div className="overflow-x-auto scrollbar-thin">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b text-[11px] font-semibold uppercase tracking-widest text-slate-500"
              style={{ borderColor: '#1E2D45' }}>
            <th className="pb-2.5 pr-3 text-left">#</th>
            <th className="pb-2.5 pr-4 text-left">Club</th>
            <th className="px-2 pb-2.5 text-center">MP</th>
            <th className="px-2 pb-2.5 text-center">W</th>
            <th className="px-2 pb-2.5 text-center">D</th>
            <th className="px-2 pb-2.5 text-center">L</th>
            <th className="px-2 pb-2.5 text-center">GF</th>
            <th className="px-2 pb-2.5 text-center">GA</th>
            <th className="px-2 pb-2.5 text-center">GD</th>
            <th className="px-2 pb-2.5 text-center font-bold text-white">Pts</th>
            <th className="hidden pb-2.5 pl-3 text-left sm:table-cell">Form</th>
          </tr>
        </thead>
        <tbody>
          {standings.map((row) => {
            const isHighlighted = highlightTeamId === row.team.id;
            const posColor = positionColor(row.position, total);
            const prevPos = previousPositions?.[row.team.id];

            return (
              <tr
                key={row.team.id}
                className="table-row-hover border-b"
                style={{
                  borderColor: '#1E2D45',
                  background: isHighlighted ? 'rgba(16,185,129,0.07)' : undefined,
                }}
              >
                {/* Position with color bar + rank change */}
                <td className="py-3 pr-3">
                  <div className="flex items-center gap-1.5">
                    <div
                      className="h-4 w-0.5 rounded-full"
                      style={{ background: posColor }}
                    />
                    <span className="w-5 text-slate-400 tabular">{row.position}</span>
                    <RankChange current={row.position} previous={prevPos} />
                  </div>
                </td>
                <td className="py-3 pr-4">
                  <span className={`font-semibold ${isHighlighted ? 'text-green-400' : 'text-white'}`}>
                    {row.team.shortName ?? row.team.name ?? '–'}
                  </span>
                </td>
                <td className="px-2 py-3 text-center text-slate-300">{row.played}</td>
                <td className="px-2 py-3 text-center font-medium" style={{ color: '#10B981' }}>{row.won}</td>
                <td className="px-2 py-3 text-center text-slate-400">{row.drawn}</td>
                <td className="px-2 py-3 text-center font-medium" style={{ color: '#EF4444' }}>{row.lost}</td>
                <td className="px-2 py-3 text-center text-slate-300">{row.goalsFor}</td>
                <td className="px-2 py-3 text-center text-slate-300">{row.goalsAgainst}</td>
                <td className="px-2 py-3 text-center font-medium"
                    style={{ color: row.goalDifference > 0 ? '#10B981' : row.goalDifference < 0 ? '#EF4444' : '#64748B' }}>
                  {row.goalDifference > 0 ? `+${row.goalDifference}` : row.goalDifference}
                </td>
                <td className="px-2 py-3 text-center">
                  <span className="font-extrabold text-white tabular">{row.points}</span>
                </td>
                <td className="hidden py-3 pl-3 sm:table-cell">
                  {row.form && (
                    <div className="flex gap-1">
                      {row.form.slice(-5).map((f, i) => (
                        <span
                          key={i}
                          className="flex h-5 w-5 items-center justify-center rounded-full text-[9px] font-extrabold text-white"
                          style={{ background: formColors[f] ?? '#334155', boxShadow: `0 1px 4px ${formColors[f] ?? '#334155'}66` }}
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
