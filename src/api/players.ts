import apiClient from './client';
import type { PlayerResponse } from '../types';

export const getPlayers = async (): Promise<PlayerResponse[]> => {
  const { data } = await apiClient.get<PlayerResponse[]>('/players');
  return data;
};

export const getPlayer = async (id: number): Promise<PlayerResponse> => {
  const { data } = await apiClient.get<PlayerResponse>(`/players/${id}`);
  return data;
};
