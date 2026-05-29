import apiClient from './client';
import type { MatchResponse, MatchEventResponse } from '../types';

export const getMatch = async (id: number): Promise<MatchResponse> => {
  const { data } = await apiClient.get<MatchResponse>(`/matches/${id}`);
  return data;
};

export const getMatchEvents = async (id: number): Promise<MatchEventResponse[]> => {
  const { data } = await apiClient.get<MatchEventResponse[]>(`/matches/${id}/events`);
  return data;
};
