import { useEffect } from 'react';
import { X, User, Flag, Hash, Shirt } from 'lucide-react';
import type { PlayerResponse } from '../../types';

const POSITION_META: Record<string, { label: string; color: string; bg: string }> = {
  GK: { label: 'GK',  color: '#F59E0B', bg: 'rgba(245,158,11,0.15)' },
  DEF: { label: 'DEF', color: '#3B82F6', bg: 'rgba(59,130,246,0.15)' },
  MID: { label: 'MID', color: '#10B981', bg: 'rgba(16,185,129,0.15)' },
  FWD: { label: 'FWD', color: '#EF4444', bg: 'rgba(239,68,68,0.15)' },
};

function classifyPosition(p: PlayerResponse): 'GK' | 'DEF' | 'MID' | 'FWD' {
  const pos = (p.defaultPosition ?? p.position ?? p.positions?.[0] ?? '').toUpperCase();
  if (pos.includes('GOAL') || pos === 'GK' || pos === 'G') return 'GK';
  if (pos.includes('DEFEND') || ['CB', 'LB', 'RB', 'WB', 'LWB', 'RWB', 'DEF'].some((x) => pos.includes(x))) return 'DEF';
  if (pos.includes('FORWARD') || pos.includes('STRIKER') || ['ST', 'CF', 'FW', 'FWD'].some((x) => pos.includes(x))) return 'FWD';
  if (pos.includes('MID') || ['CM', 'CAM', 'CDM', 'LM', 'RM', 'LW', 'RW'].some((x) => pos.includes(x))) return 'MID';
  return 'MID';
}

export interface PlayerStats {
  goals?: number;
  assists?: number;
  appearances?: number;
  yellowCards?: number;
  redCards?: number;
  minutesPlayed?: number;
}

interface PlayerModalProps {
  player: PlayerResponse | null;
  stats?: PlayerStats;
  onClose: () => void;
}

export default function PlayerModal({ player, stats, onClose }: PlayerModalProps) {
  useEffect(() => {
    if (!player) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [player, onClose]);

  if (!player) return null;

  const posKey = classifyPosition(player);
  const posMeta = POSITION_META[posKey];
  const posLabel = player.defaultPosition ?? player.position ?? player.positions?.[0] ?? posKey;

  const statItems = [
    stats?.goals     != null && { label: 'Goals',    value: stats.goals,     color: '#00C853' },
    stats?.assists   != null && { label: 'Assists',  value: stats.assists,   color: '#60A5FA' },
    stats?.appearances != null && { label: 'Apps',   value: stats.appearances, color: '#94A3B8' },
    stats?.yellowCards != null && { label: 'Yellow', value: stats.yellowCards, color: '#F59E0B' },
    stats?.redCards  != null && { label: 'Red',      value: stats.redCards,  color: '#EF4444' },
    stats?.minutesPlayed != null && { label: 'Mins', value: stats.minutesPlayed, color: '#94A3B8' },
  ].filter(Boolean) as { label: string; value: number; color: string }[];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(4,7,15,0.8)' }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-sm rounded-2xl p-6 animate-slide-up"
        style={{
          background: 'linear-gradient(160deg, #0d1a2d 0%, #0a1422 100%)',
          border: '1px solid rgba(255,255,255,0.09)',
          boxShadow: '0 24px 80px rgba(0,0,0,0.7)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-full transition-colors hover:bg-white/10"
          style={{ color: '#64748B' }}
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header — FPL shirt card */}
        <div className="mb-5 flex items-start gap-4">
          {/* Shirt */}
          <div
            className="relative flex h-16 w-14 shrink-0 items-end justify-center rounded-lg pb-1"
            style={{ background: posMeta.bg, border: `2px solid ${posMeta.color}22` }}
          >
            <Shirt className="absolute top-2 h-9 w-9" style={{ color: posMeta.color, opacity: 0.9 }} />
            {player.jerseyNumber != null && (
              <span className="relative z-10 text-[11px] font-extrabold" style={{ color: '#fff' }}>
                {player.jerseyNumber}
              </span>
            )}
          </div>

          {/* Name + pos badge */}
          <div className="min-w-0 flex-1 pt-1">
            <span
              className="mb-1.5 inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider"
              style={{ background: posMeta.bg, color: posMeta.color }}
            >
              {posLabel}
            </span>
            <h2 className="text-xl font-extrabold leading-tight text-white">{player.name}</h2>
            {player.teamName && (
              <p className="mt-0.5 text-[12px] text-slate-400">{player.teamName}</p>
            )}
          </div>
        </div>

        {/* Bio grid */}
        <div className="mb-4 grid grid-cols-2 gap-2.5">
          {player.age != null && (
            <div
              className="flex items-center gap-2 rounded-xl px-3 py-2.5"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <User className="h-3.5 w-3.5 shrink-0 text-slate-500" />
              <div>
                <p className="text-[10px] text-slate-500">Age</p>
                <p className="text-sm font-bold text-white">{player.age}</p>
              </div>
            </div>
          )}
          {player.nationality && (
            <div
              className="flex items-center gap-2 rounded-xl px-3 py-2.5"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <Flag className="h-3.5 w-3.5 shrink-0 text-slate-500" />
              <div>
                <p className="text-[10px] text-slate-500">Nationality</p>
                <p className="text-sm font-bold text-white">{player.nationality}</p>
              </div>
            </div>
          )}
          {player.jerseyNumber != null && (
            <div
              className="flex items-center gap-2 rounded-xl px-3 py-2.5"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <Hash className="h-3.5 w-3.5 shrink-0 text-slate-500" />
              <div>
                <p className="text-[10px] text-slate-500">Jersey</p>
                <p className="text-sm font-bold text-white">#{player.jerseyNumber}</p>
              </div>
            </div>
          )}
          {player.dateOfBirth && (
            <div
              className="flex items-center gap-2 rounded-xl px-3 py-2.5"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <User className="h-3.5 w-3.5 shrink-0 text-slate-500" />
              <div>
                <p className="text-[10px] text-slate-500">Born</p>
                <p className="text-sm font-bold text-white">{player.dateOfBirth}</p>
              </div>
            </div>
          )}
        </div>

        {/* Stats */}
        {statItems.length > 0 && (
          <>
            <div className="mb-2 h-px" style={{ background: 'rgba(255,255,255,0.06)' }} />
            <div className="grid grid-cols-3 gap-2">
              {statItems.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl py-2.5 text-center"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
                >
                  <p className="text-xl font-extrabold" style={{ color: s.color }}>{s.value}</p>
                  <p className="text-[10px] text-slate-500">{s.label}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
