// ─── Competition ───────────────────────────────────────────────────────────────

export interface CompetitionResponse {
  id: number | string;
  name: string;
  description?: string;
  logoUrl?: string;
  country?: string;
  status: 'ACTIVE' | 'INACTIVE' | 'COMPLETED';
}

// ─── Season ────────────────────────────────────────────────────────────────────

export interface SeasonResponse {
  id: number;
  name: string;
  startDate: string;
  endDate: string;
  competitionId: number;
}

// ─── Round ─────────────────────────────────────────────────────────────────────

export interface RoundResponse {
  id: number;
  name: string;
  roundNumber: number;
  seasonId: number;
}

// ─── Team ──────────────────────────────────────────────────────────────────────

export interface TeamResponse {
  id: number | string;
  name: string;
  shortName?: string;
  logo?: string;
  logoUrl?: string;
  city?: string;
  country?: string;
  foundedYear?: number;
  listOfPlayers?: PlayerResponse[];
}

// ─── Player ────────────────────────────────────────────────────────────────────

export interface PlayerResponse {
  id: number;
  name: string;          // actual backend field (full name)
  firstName?: string;
  lastName?: string;
  age?: number;
  position?: string;
  defaultPosition?: string;
  positions?: string[];
  nationality?: string;
  dateOfBirth?: string;
  teamId?: number;
  teamName?: string;
  jerseyNumber?: number;
}

// ─── Match ─────────────────────────────────────────────────────────────────────

export type MatchStatus =
  | 'SCHEDULED'
  | 'LIVE'
  | 'HALF_TIME'
  | 'FINISHED'
  | 'CANCELLED'
  | 'POSTPONED';

export interface MatchResponse {
  id: number;
  homeTeam: TeamResponse;
  awayTeam: TeamResponse;
  homeScore?: number;
  awayScore?: number;
  status: MatchStatus;
  matchDate: string;
  roundId?: number;
  roundName?: string;
  competitionId?: number;
  competitionName?: string;
  minute?: number;
  venue?: string;
}

// ─── Match Event ───────────────────────────────────────────────────────────────

export type MatchEventType =
  | 'GOAL'
  | 'OWN_GOAL'
  | 'PENALTY'
  | 'YELLOW_CARD'
  | 'RED_CARD'
  | 'YELLOW_RED_CARD'
  | 'SUBSTITUTION';

export interface MatchEventResponse {
  id: number;
  matchId: number;
  type: MatchEventType;
  minute: number;
  extraMinute?: number;
  playerId?: number;
  playerName?: string;
  teamId?: number;
  teamName?: string;
  assistPlayerId?: number;
  assistPlayerName?: string;
  substitutedPlayerId?: number;
  substitutedPlayerName?: string;
}

// ─── Standing ──────────────────────────────────────────────────────────────────

export interface StandingResponse {
  position: number;
  team: TeamResponse;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
  form?: string[];
}

// ─── Team Stats ────────────────────────────────────────────────────────────────

export interface CompetitionTeamStatsResponse {
  team: TeamResponse;
  matches: number;
  wins: number;
  draws: number;
  losses: number;
  goalsScored: number;
  goalsConceded: number;
  goalDifference: number;
  points: number;
  cleanSheets: number;
}

// ─── Player Stats ──────────────────────────────────────────────────────────────

export interface CompetitionPlayerStatsResponse {
  player: PlayerResponse;
  team: TeamResponse;
  // flat fields — backend may return these directly
  playerName?: string;
  teamName?: string;
  goals: number;
  assists: number;
  yellowCards: number;
  redCards: number;
  appearances: number;
  minutesPlayed: number;
}
