import apiClient from './client';
import type {
  CompetitionResponse,
  MatchResponse,
  StandingResponse,
  CompetitionTeamStatsResponse,
  CompetitionPlayerStatsResponse,
} from '../types';

export const getCompetitions = async (): Promise<CompetitionResponse[]> => {
  const { data } = await apiClient.get<CompetitionResponse[]>('/competitions');
  return data;
};

export const getCompetition = async (id: string | number): Promise<CompetitionResponse> => {
  const { data } = await apiClient.get<CompetitionResponse>(`/competitions/${id}`);
  return data;
};

export const getCompetitionMatches = async (id: string | number): Promise<MatchResponse[]> => {
  const { data } = await apiClient.get<MatchResponse[]>(`/competitions/${id}/matches`);
  return data;
};

export const getCompetitionStandings = async (id: string | number): Promise<StandingResponse[]> => {
  const { data } = await apiClient.get<StandingResponse[]>(`/competitions/${id}/standings`);
  return data;
};

export const getCompetitionTeamStats = async (
  id: string | number,
): Promise<CompetitionTeamStatsResponse[]> => {
  const { data } = await apiClient.get<CompetitionTeamStatsResponse[]>(
    `/competitions/${id}/team-stats`,
  );
  return data;
};

export const getCompetitionPlayerStats = async (
  id: string | number,
): Promise<CompetitionPlayerStatsResponse[]> => {
  const { data } = await apiClient.get<CompetitionPlayerStatsResponse[]>(
    `/competitions/${id}/player-stats`,
  );
  return data;
};

export const getTopScorers = async (id: string | number): Promise<CompetitionPlayerStatsResponse[]> => {
  const { data } = await apiClient.get<CompetitionPlayerStatsResponse[]>(
    `/competitions/${id}/top-scorers`,
  );
  return data;
};

export const getTopAssists = async (id: string | number): Promise<CompetitionPlayerStatsResponse[]> => {
  const { data } = await apiClient.get<CompetitionPlayerStatsResponse[]>(
    `/competitions/${id}/top-assists`,
  );
  return data;
};

export const getDiscipline = async (id: string | number): Promise<CompetitionPlayerStatsResponse[]> => {
  const { data } = await apiClient.get<CompetitionPlayerStatsResponse[]>(
    `/competitions/${id}/discipline`,
  );
  return data;
};
