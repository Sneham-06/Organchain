import { apiFetch } from './api';

export const recipientService = {
  getAll: (status?: string, urgency?: string) => {
    const params = new URLSearchParams();
    if (status)  params.set('status', status);
    if (urgency) params.set('urgency', urgency);
    return apiFetch(`/recipients${params.size ? `?${params}` : ''}`);
  },

  getById: (id: string) =>
    apiFetch(`/recipients/${id}`),

  create: (data: Record<string, unknown>) =>
    apiFetch<any>('/recipients', { method: 'POST', body: JSON.stringify(data) }),

  approve: (id: string) =>
    apiFetch(`/recipients/${id}/approve`, { method: 'PATCH' }),

  reject: (id: string) =>
    apiFetch(`/recipients/${id}/reject`, { method: 'PATCH' }),
};
