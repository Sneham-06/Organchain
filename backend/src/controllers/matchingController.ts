import { Request, Response } from 'express';
import { supabase } from '../lib/supabase';
import type { ApiResponse, MatchResult } from '../types';
import { getHospitalFilter } from '../middleware/auth';

/**
 * Calculates a simple AI compatibility score between a donor and recipient.
 * In production, replace with a real ML model or external AI service.
 */
function calculateScore(donor: Record<string, unknown>, recipient: Record<string, unknown>) {
  const bloodMatch = donor.blood_group === recipient.blood_group ? 100 : 60;
  const tissueMatch = Math.floor(Math.random() * 30 + 70); // placeholder
  const organViability = Math.floor(Math.random() * 20 + 75);
  const urgencyMap: Record<string, number> = { critical: 99, high: 80, medium: 55, low: 30 };
  const urgencyScore = urgencyMap[recipient.urgency as string] ?? 50;
  const waitTimeRank = Math.min(100, Math.floor((donor as { waiting_time_days?: number }).waiting_time_days ?? 365 / 365 * 100));

  const overall = Math.round(
    bloodMatch * 0.30 +
    tissueMatch * 0.25 +
    organViability * 0.20 +
    urgencyScore * 0.15 +
    waitTimeRank * 0.10,
  );

  return { bloodMatch, tissueMatch, organViability, urgencyScore, waitTimeRank, overall };
}

// GET /api/matching/run?donor_id=xxx&recipient_id=yyy
export async function runMatch(req: Request, res: Response): Promise<void> {
  const { donor_id, recipient_id } = req.query;
  if (!donor_id || !recipient_id) {
    res.status(400).json({ success: false, error: 'donor_id and recipient_id are required' } as ApiResponse);
    return;
  }

  const [{ data: donor }, { data: recipient }] = await Promise.all([
    supabase.from('donors').select('*').eq('id', donor_id).single(),
    supabase.from('recipients').select('*').eq('id', recipient_id).single(),
  ]);

  if (!donor || !recipient) {
    res.status(404).json({ success: false, error: 'Donor or recipient not found' } as ApiResponse);
    return;
  }

  if (req.userHospitalId) {
    if (donor.hospital_id !== req.userHospitalId && recipient.hospital_id !== req.userHospitalId) {
      res.status(403).json({ success: false, error: 'Access denied to these donor/recipient records' } as ApiResponse);
      return;
    }
  }

  if (donor.organ !== recipient.required_organ) {
    res.status(400).json({ success: false, error: 'Organ type mismatch' } as ApiResponse);
    return;
  }

  const scores = calculateScore(donor, recipient);
  const result: Omit<MatchResult, 'created_at'> = {
    donor_id:            donor_id as string,
    recipient_id:        recipient_id as string,
    overall_score:       scores.overall,
    blood_compatibility: scores.bloodMatch,
    tissue_match:        scores.tissueMatch,
    organ_viability:     scores.organViability,
    urgency_score:       scores.urgencyScore,
    wait_time_rank:      scores.waitTimeRank,
  };

  // Persist the match result
  const { data: saved, error } = await supabase
    .from('match_results').insert(result).select().single();

  if (error) {
    res.status(500).json({ success: false, error: error.message } as ApiResponse);
    return;
  }
  res.json({ success: true, data: saved, message: `AI match score: ${scores.overall}%` } as ApiResponse<MatchResult>);
}

// GET /api/matching/results
export async function getMatchResults(req: Request, res: Response): Promise<void> {
  const { donor_id, recipient_id } = req.query;
  let query = supabase.from('match_results').select('*, recipient:recipients(*), donor:donors(*)').order('overall_score', { ascending: false });
  if (donor_id)    query = query.eq('donor_id', donor_id);
  if (recipient_id) query = query.eq('recipient_id', recipient_id);

  if (req.userHospitalId) {
    // Fetch donor IDs and recipient IDs for this hospital using hospital_id
    const [{ data: ownDonors }, { data: ownRecipients }] = await Promise.all([
      supabase.from('donors').select('id').eq('hospital_id', req.userHospitalId),
      supabase.from('recipients').select('id').eq('hospital_id', req.userHospitalId),
    ]);
    const donorIds = (ownDonors || []).map(d => d.id);
    const recipientIds = (ownRecipients || []).map(r => r.id);

    const orConditions: string[] = [];
    if (donorIds.length > 0) orConditions.push(`donor_id.in.(${donorIds.join(',')})`);
    if (recipientIds.length > 0) orConditions.push(`recipient_id.in.(${recipientIds.join(',')})`);

    if (orConditions.length > 0) {
      query = query.or(orConditions.join(','));
    } else {
      res.json({ success: true, data: [] });
      return;
    }
  }

  const { data, error } = await query;
  if (error) {
    res.status(500).json({ success: false, error: error.message } as ApiResponse);
    return;
  }
  res.json({ success: true, data } as ApiResponse<MatchResult[]>);
}
