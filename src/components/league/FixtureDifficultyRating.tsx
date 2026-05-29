import type { StandingResponse, MatchResponse } from '../../types';

interface FixtureDifficultyRatingProps {
  standings: StandingResponse[];
  matches: MatchResponse[];
  topN?: number;
}

// Difficulty based on opponent's standing position
// 1-4 = hardest (red), 5-8 = hard (orange), 9-13 = medium (yellow), 14+ = easy (green)
function getDifficulty(opponentPosition: number, total: number): {
  label: string;
  color: string;
  bg: string;
  score: number;
} {
  const ratio = opponentPosition / total;
  if (ratio <= 0.25) return { label: 'H', color: '#fff', bg: '#DC2626', score: 5 };   // top 25% — hardest
  if (ratio <= 0.45) return { label: 'H', color: '#fff', bg: '#EA580C', score: 4 };   // upper mid
  if (ratio <= 0.65) return { label: 'M', color: '#000', bg: '#EAB308', score: 3 };   // mid
  if (ratio <= 0.85) return { label: 'E', color: '#000', bg: '#84CC16', score: 2 };   // lower mid
  return { label: 'E', color: '#000', bg: '#22C55E', score: 1 };                       // bottom — easiest
}

export default function FixtureDifficultyRating({
  standings,
  matches,
  topN = 10,
}: FixtureDifficultyRatingProps) {
  if (!standings.length || !matches.length) return null;

  const total = standings.length;
  const posMap = Object.fromEntries(standings.map((s) => [s.team.id, s.position]));

  // Only upcoming matches
  const upcoming = matches.filter((m) => m.status === 'SCHEDULED');

  // For each team in top N standings, find next 5 upcoming fixtures
  const rows = standings.slice(0, topN).map((s) => {
    const teamId = s.team.id;
    const fixtures = upcoming
      .filter((m) => m.homeTeam.id === teamId || m.awayTeam.id === teamId)
      .slice(0, 5)
      .map((m) => {
        const isHome = m.homeTeam.id === teamId;
        const opponent = isHome ? m.awayTeam : m.homeTeam;
        const opponentPos = posMap[opponent.id] ?? Math.ceil(total * 0.5);
        const diff = getDifficulty(opponentPos, total);
        return {
          opponent: opponent.shortName ?? opponent.name,
          isHome,
          ...diff,
        };
      });
    return { standing: s, fixtures };
  });

  return (
    <div className="overflow-x-auto scrollbar-thin">
      {/* Legend */}
      <div className="mb-3 flex items-center gap-3 flex-wrap">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">FDR</span>
        {[
          { bg: '#22C55E', label: 'Very Easy' },
          { bg: '#84CC16', label: 'Easy' },
          { bg: '#EAB308', label: 'Medium' },
          { bg: '#EA580C', label: 'Hard' },
          { bg: '#DC2626', label: 'Very Hard' },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-1">
            <div className="h-3 w-3 rounded-sm" style={{ background: item.bg }} />
            <span className="text-[10px] text-slate-500">{item.label}</span>
          </div>
        ))}
      </div>

      <table className="w-full text-sm">
        <thead>
          <tr
            className="border-b text-[10px] font-semibold uppercase tracking-widest text-slate-500"
            style={{ borderColor: '#1E2D45' }}
          >
            <th className="pb-2 pr-2 text-left">#</th>
            <th className="pb-2 pr-4 text-left">Club</th>
            <th className="pb-2 pr-2 text-center font-bold text-white">Pts</th>
            <th className="pb-2 pl-4 text-left" colSpan={5}>Next fixtures</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ standing, fixtures }) => (
            <tr
              key={standing.team.id}
              className="border-b"
              style={{ borderColor: '#1E2D45' }}
            >
              {/* Position */}
              <td className="py-2.5 pr-2 text-slate-500 text-[12px]">{standing.position}</td>

              {/* Team */}
              <td className="py-2.5 pr-4 font-semibold text-white text-[13px]">
                {standing.team.shortName ?? standing.team.name}
              </td>

              {/* Points */}
              <td className="py-2.5 pr-4 text-center font-extrabold text-white tabular text-[13px]">
                {standing.points}
              </td>

              {/* FDR blocks */}
              <td className="py-2.5" colSpan={5}>
                <div className="flex gap-1">
                  {fixtures.length === 0 && (
                    <span className="text-[11px] text-slate-600">No fixtures</span>
                  )}
                  {fixtures.map((f, i) => (
                    <div
                      key={i}
                      className="group relative flex flex-col items-center"
                      title={`${f.isHome ? 'vs' : '@'} ${f.opponent}`}
                    >
                      {/* Difficulty block */}
                      <div
                        className="flex h-8 w-10 cursor-default items-center justify-center rounded-md text-[10px] font-extrabold"
                        style={{ background: f.bg, color: f.color }}
                      >
                        {f.opponent.slice(0, 3).toUpperCase()}
                      </div>
                      {/* H/A indicator */}
                      <span className="mt-0.5 text-[8px] font-semibold uppercase text-slate-500">
                        {f.isHome ? 'H' : 'A'}
                      </span>
                      {/* Tooltip */}
                      <div
                        className="pointer-events-none absolute bottom-full left-1/2 mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-lg px-2 py-1 text-[10px] font-semibold opacity-0 transition-opacity group-hover:opacity-100"
                        style={{
                          background: '#0a1422',
                          border: '1px solid rgba(255,255,255,0.1)',
                          color: '#fff',
                          zIndex: 10,
                        }}
                      >
                        {f.isHome ? 'vs' : '@'} {f.opponent}
                      </div>
                    </div>
                  ))}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
