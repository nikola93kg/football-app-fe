import apiClient from './client';
import type { TeamResponse, PlayerResponse } from '../types';

export const getTeams = async (): Promise<TeamResponse[]> => {
  const { data } = await apiClient.get<TeamResponse[]>('/teams');
  return data;
};

export const getTeam = async (id: string | number): Promise<TeamResponse> => {
  const { data } = await apiClient.get<TeamResponse>(`/teams/${id}`);
  return data;
};

export const getTeamPlayers = async (id: string | number): Promise<PlayerResponse[]> => {
  const { data } = await apiClient.get<PlayerResponse[]>(`/teams/${id}/players`);
  return data;
};
