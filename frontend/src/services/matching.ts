import { apiFetch } from './api';

export const matchingService = {
  runMatch: (donorId: string, recipientId: string) =>
    apiFetch(`/matching/run?donor_id=${donorId}&recipient_id=${recipientId}`),

  getResults: (donorId?: string, recipientId?: string) => {
    const params = new URLSearchParams();
    if (donorId)     params.set('donor_id', donorId);
    if (recipientId) params.set('recipient_id', recipientId);
    return apiFetch(`/matching/results${params.size ? `?${params}` : ''}`);
  },
};

export const blockchainService = {
  getTransactions: (entityType?: string) =>
    apiFetch(`/blockchain/transactions${entityType ? `?entity_type=${entityType}` : ''}`),

  getByHash: (txHash: string) =>
    apiFetch(`/blockchain/transactions/${txHash}`),

  getStats: () =>
    apiFetch('/blockchain/stats'),
};
