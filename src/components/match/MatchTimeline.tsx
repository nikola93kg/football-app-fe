import type { MatchEventResponse, MatchResponse } from '../../types';

interface MatchTimelineProps {
  events: MatchEventResponse[];
  match: MatchResponse;
}

const eventIcons: Record<string, string> = {
  GOAL: '⚽',
  OWN_GOAL: '⚽',
  PENALTY: '⚽',
  YELLOW_CARD: '🟨',
  RED_CARD: '🟥',
  YELLOW_RED_CARD: '🟧',
  SUBSTITUTION: '🔄',
};

const eventLabels: Record<string, string> = {
  GOAL: 'Goal',
  OWN_GOAL: 'Own Goal',
  PENALTY: 'Penalty',
  YELLOW_CARD: 'Yellow Card',
  RED_CARD: 'Red Card',
  YELLOW_RED_CARD: '2nd Yellow',
  SUBSTITUTION: 'Substitution',
};

export default function MatchTimeline({ events, match }: MatchTimelineProps) {
  if (events.length === 0) {
    return <p className="py-8 text-center text-sm text-gray-500">No events recorded yet.</p>;
  }

  const sorted = [...events].sort((a, b) => a.minute - b.minute);

  return (
    <div className="space-y-1">
      {sorted.map((event) => {
        const isHome = event.teamId === match.homeTeam.id;

        return (
          <div key={event.id} className={`flex items-center gap-3 py-2 ${isHome ? '' : 'flex-row-reverse'}`}>
            {/* Minute */}
            <span className="w-10 shrink-0 text-center text-xs font-bold text-gray-400">
              {event.minute}{event.extraMinute ? `+${event.extraMinute}` : ''}'
            </span>

            {/* Icon */}
            <span className="text-base">{eventIcons[event.type] ?? '•'}</span>

            {/* Detail */}
            <div className={`flex flex-col text-sm ${isHome ? '' : 'items-end'}`}>
              <span className="font-medium text-white">
                {event.playerName ?? '–'}
              </span>
              <span className="text-xs text-gray-400">
                {eventLabels[event.type]}
                {event.type === 'GOAL' && event.assistPlayerName
                  ? ` (assist: ${event.assistPlayerName})`
                  : ''}
                {event.type === 'OWN_GOAL' ? ' (OG)' : ''}
                {event.type === 'SUBSTITUTION' && event.substitutedPlayerName
                  ? ` ↑ ${event.substitutedPlayerName}`
                  : ''}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
