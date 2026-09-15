import { apiFetch } from './api';

export const donorService = {
  getAll: (status?: string) =>
    apiFetch(`/donors${status ? `?status=${status}` : ''}`),

  getById: (id: string) =>
    apiFetch(`/donors/${id}`),

  create: (data: Record<string, unknown>) =>
    apiFetch<any>('/donors', { method: 'POST', body: JSON.stringify(data) }),

  approve: (id: string) =>
    apiFetch(`/donors/${id}/approve`, { method: 'PATCH' }),

  reject: (id: string) =>
    apiFetch(`/donors/${id}/reject`, { method: 'PATCH' }),
};
