import { Request, Response } from 'express';
import { supabase } from '../lib/supabase';
import type { ApiResponse, BlockchainTransaction } from '../types';
import { getHospitalFilter } from '../middleware/auth';

// Helper to get all entity IDs associated with a hospital (donors, recipients, matches)
async function getHospitalEntityIds(hospitalName: string): Promise<string[]> {
  const baseName = getHospitalFilter(hospitalName);
  
  // 1. Fetch own donors
  const { data: donors } = await supabase
    .from('donors')
    .select('id')
    .ilike('hospital_name', `%${baseName}%`);
  const donorIds = (donors || []).map(d => d.id);

  // 2. Fetch own recipients
  const { data: recipients } = await supabase
    .from('recipients')
    .select('id')
    .ilike('hospital_name', `%${baseName}%`);
  const recipientIds = (recipients || []).map(r => r.id);

  // 3. Fetch matches referencing own donors or recipients
  let matchIds: string[] = [];
  if (donorIds.length > 0 || recipientIds.length > 0) {
    const orConditions: string[] = [];
    if (donorIds.length > 0) orConditions.push(`donor_id.in.(${donorIds.join(',')})`);
    if (recipientIds.length > 0) orConditions.push(`recipient_id.in.(${recipientIds.join(',')})`);
    
    if (orConditions.length > 0) {
      const { data: matches } = await supabase
        .from('match_results')
        .select('id')
        .or(orConditions.join(','));
      matchIds = (matches || []).map(m => m.id);
    }
  }

  return [...donorIds, ...recipientIds, ...matchIds];
}

// GET /api/blockchain/transactions
export async function getTransactions(req: Request, res: Response): Promise<void> {
  const { entity_type, page = 1, limit = 20 } = req.query;
  const from = (Number(page) - 1) * Number(limit);
  const to   = from + Number(limit) - 1;

  let query = supabase
    .from('blockchain_transactions')
    .select('*', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range(from, to);

  if (entity_type) query = query.eq('entity_type', entity_type);

  if (req.userHospitalId) {
    query = query.eq('hospital_id', req.userHospitalId);
  }

  const { data, error, count } = await query;
  if (error) {
    res.status(500).json({ success: false, error: error.message } as ApiResponse);
    return;
  }
  res.json({ success: true, data, meta: { total: count, page: Number(page), limit: Number(limit) } });
}

// GET /api/blockchain/transactions/:txHash
export async function getTransactionByHash(req: Request, res: Response): Promise<void> {
  const { data, error } = await supabase
    .from('blockchain_transactions')
    .select('*')
    .eq('tx_hash', req.params.txHash)
    .single();

  if (error || !data) {
    res.status(404).json({ success: false, error: 'Transaction not found' } as ApiResponse);
    return;
  }

  if (req.userHospitalId && data.hospital_id !== req.userHospitalId) {
    res.status(403).json({ success: false, error: 'Access denied to this transaction' } as ApiResponse);
    return;
  }

  res.json({ success: true, data } as ApiResponse<BlockchainTransaction>);
}

// GET /api/blockchain/stats
export async function getBlockchainStats(req: Request, res: Response): Promise<void> {
  let query = supabase
    .from('blockchain_transactions')
    .select('action');

  if (req.userHospitalId) {
    query = query.eq('hospital_id', req.userHospitalId);
  }

  const { data, error } = await query;

  if (error) {
    res.status(500).json({ success: false, error: error.message } as ApiResponse);
    return;
  }

  const stats = (data ?? []).reduce<Record<string, number>>((acc, tx) => {
    acc[tx.action] = (acc[tx.action] ?? 0) + 1;
    return acc;
  }, {});

  res.json({ success: true, data: { total: data?.length ?? 0, breakdown: stats } });
}

