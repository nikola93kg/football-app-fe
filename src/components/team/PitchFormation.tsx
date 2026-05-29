import { useState } from 'react';
import { Shirt } from 'lucide-react';
import type { PlayerResponse } from '../../types';
import PlayerModal from '../player/PlayerModal';

// ── Position classification ───────────────────────────────────────
type PosGroup = 'GK' | 'DEF' | 'MID' | 'FWD';

const POS_META: Record<PosGroup, { label: string; color: string; bg: string; ring: string }> = {
  GK:  { label: 'GK',  color: '#F59E0B', bg: 'rgba(245,158,11,0.2)',  ring: '#F59E0B' },
  DEF: { label: 'DEF', color: '#3B82F6', bg: 'rgba(59,130,246,0.2)',  ring: '#3B82F6' },
  MID: { label: 'MID', color: '#10B981', bg: 'rgba(16,185,129,0.2)',  ring: '#10B981' },
  FWD: { label: 'FWD', color: '#EF4444', bg: 'rgba(239,68,68,0.2)',   ring: '#EF4444' },
};

const GROUP_ORDER: PosGroup[] = ['FWD', 'MID', 'DEF', 'GK'];

function classifyPosition(p: PlayerResponse): PosGroup {
  const pos = (p.defaultPosition ?? p.position ?? p.positions?.[0] ?? '').toUpperCase();
  if (pos.includes('GOAL') || pos === 'GK' || pos === 'G') return 'GK';
  if (pos.includes('DEFEND') || ['CB', 'LB', 'RB', 'WB', 'LWB', 'RWB', 'DEF'].some((x) => pos.includes(x))) return 'DEF';
  if (pos.includes('FORWARD') || pos.includes('STRIKER') || ['ST', 'CF', 'FW', 'FWD'].some((x) => pos.includes(x))) return 'FWD';
  if (pos.includes('MID') || ['CM', 'CAM', 'CDM', 'LM', 'RM', 'LW', 'RW'].some((x) => pos.includes(x))) return 'MID';
  return 'MID';
}

// ── Player card ───────────────────────────────────────────────────
function PlayerCard({
  player,
  onClick,
}: {
  player: PlayerResponse;
  onClick: () => void;
}) {
  const posKey = classifyPosition(player);
  const meta = POS_META[posKey];
  const shortName = player.name.split(' ').slice(-1)[0] ?? player.name;

  return (
    <button
      onClick={onClick}
      className="group flex flex-col items-center gap-1 focus:outline-none"
      style={{ width: 64 }}
    >
      {/* Shirt */}
      <div
        className="relative flex h-[52px] w-[46px] items-end justify-center rounded-lg pb-0.5 transition-transform duration-150 group-hover:scale-110"
        style={{
          background: meta.bg,
          border: `1.5px solid ${meta.ring}44`,
          boxShadow: `0 4px 16px ${meta.ring}22`,
        }}
      >
        <Shirt
          className="absolute top-1.5 h-8 w-8"
          style={{ color: meta.color, opacity: 0.95 }}
        />
        {player.jerseyNumber != null && (
          <span
            className="relative z-10 text-[10px] font-extrabold"
            style={{ color: '#fff', textShadow: '0 1px 2px rgba(0,0,0,0.8)' }}
          >
            {player.jerseyNumber}
          </span>
        )}
        {/* Position badge */}
        <span
          className="absolute -top-2 left-1/2 -translate-x-1/2 rounded-full px-1.5 py-px text-[8px] font-extrabold uppercase"
          style={{ background: meta.color, color: '#000' }}
        >
          {posKey}
        </span>
      </div>
      {/* Name */}
      <span
        className="max-w-[64px] truncate text-center text-[11px] font-semibold text-white"
        style={{ textShadow: '0 1px 4px rgba(0,0,0,0.9)' }}
      >
        {shortName}
      </span>
    </button>
  );
}

// ── Pitch ─────────────────────────────────────────────────────────
interface PitchFormationProps {
  players: PlayerResponse[];
}

export default function PitchFormation({ players }: PitchFormationProps) {
  const [selected, setSelected] = useState<PlayerResponse | null>(null);

  if (players.length === 0) {
    return (
      <p className="py-12 text-center text-sm text-slate-500">No players registered.</p>
    );
  }

  const grouped = GROUP_ORDER.reduce<Record<PosGroup, PlayerResponse[]>>(
    (acc, key) => {
      acc[key] = players.filter((p) => classifyPosition(p) === key);
      return acc;
    },
    { FWD: [], MID: [], DEF: [], GK: [] }
  );

  return (
    <>
      {/* ── Legend ── */}
      <div className="mb-4 flex flex-wrap gap-2">
        {(Object.entries(POS_META) as [PosGroup, typeof POS_META.GK][]).map(([key, meta]) => (
          grouped[key].length > 0 && (
            <span
              key={key}
              className="flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold"
              style={{ background: meta.bg, color: meta.color, border: `1px solid ${meta.ring}33` }}
            >
              {meta.label}
              <span
                className="flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-extrabold"
                style={{ background: meta.color, color: '#000' }}
              >
                {grouped[key].length}
              </span>
            </span>
          )
        ))}
      </div>

      {/* ── Pitch ── */}
      <div
        className="relative overflow-hidden rounded-2xl"
        style={{
          background: 'linear-gradient(180deg, #1a4a2e 0%, #1f5c38 35%, #1a4a2e 65%, #164226 100%)',
          border: '2px solid rgba(255,255,255,0.08)',
          minHeight: 480,
        }}
      >
        {/* ── SVG pitch markings ── */}
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 400 480"
          preserveAspectRatio="none"
          style={{ opacity: 0.18 }}
          aria-hidden="true"
        >
          {/* Outer border */}
          <rect x="20" y="12" width="360" height="456" fill="none" stroke="white" strokeWidth="1.5" />
          {/* Halfway line */}
          <line x1="20" y1="240" x2="380" y2="240" stroke="white" strokeWidth="1" />
          {/* Centre circle */}
          <circle cx="200" cy="240" r="46" fill="none" stroke="white" strokeWidth="1" />
          {/* Centre spot */}
          <circle cx="200" cy="240" r="3" fill="white" />
          {/* Top penalty box */}
          <rect x="108" y="12" width="184" height="60" fill="none" stroke="white" strokeWidth="1" />
          {/* Top goal box */}
          <rect x="158" y="12" width="84" height="24" fill="none" stroke="white" strokeWidth="1" />
          {/* Top penalty spot */}
          <circle cx="200" cy="92" r="2.5" fill="white" />
          {/* Bottom penalty box */}
          <rect x="108" y="408" width="184" height="60" fill="none" stroke="white" strokeWidth="1" />
          {/* Bottom goal box */}
          <rect x="158" y="444" width="84" height="24" fill="none" stroke="white" strokeWidth="1" />
          {/* Bottom penalty spot */}
          <circle cx="200" cy="388" r="2.5" fill="white" />
          {/* Corners */}
          <path d="M20,12 Q28,12 28,20" fill="none" stroke="white" strokeWidth="1" />
          <path d="M380,12 Q372,12 372,20" fill="none" stroke="white" strokeWidth="1" />
          <path d="M20,468 Q28,468 28,460" fill="none" stroke="white" strokeWidth="1" />
          <path d="M380,468 Q372,468 372,460" fill="none" stroke="white" strokeWidth="1" />
        </svg>

        {/* ── Grass stripe overlay ── */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: 'repeating-linear-gradient(180deg, rgba(0,0,0,0.06) 0px, rgba(0,0,0,0.06) 30px, transparent 30px, transparent 60px)',
          }}
        />

        {/* ── Player rows ── */}
        <div className="relative z-10 flex h-full min-h-[480px] flex-col justify-around py-10 px-6">
          {GROUP_ORDER.map((group) =>
            grouped[group].length > 0 ? (
              <div
                key={group}
                className="flex items-center justify-center gap-4 flex-wrap"
              >
                {grouped[group].map((p) => (
                  <PlayerCard key={p.id} player={p} onClick={() => setSelected(p)} />
                ))}
              </div>
            ) : null
          )}
        </div>
      </div>

      {/* ── Unclassified note ── */}
      {players.some((p) => !p.position && !p.defaultPosition && !p.positions?.length) && (
        <p className="mt-2 text-center text-[11px] text-slate-600">
          Players without a position are shown as MID
        </p>
      )}

      {/* ── Modal ── */}
      <PlayerModal player={selected} onClose={() => setSelected(null)} />
    </>
  );
}
