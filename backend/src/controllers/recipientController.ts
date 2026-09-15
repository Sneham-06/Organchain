import { Request, Response } from 'express';
import { supabase } from '../lib/supabase';
import type { ApiResponse, Recipient } from '../types';
import { verifyRecipientOnChain } from '../lib/blockchain';
import { getHospitalFilter } from '../middleware/auth';
import crypto from 'crypto';

// GET /api/recipients?status=pending
export async function getRecipients(req: Request, res: Response): Promise<void> {
  const { status, urgency, page = 1, limit = 20 } = req.query;
  const from = (Number(page) - 1) * Number(limit);
  const to   = from + Number(limit) - 1;

  let query = supabase.from('recipients').select('*', { count: 'exact' }).range(from, to);
  if (status)  query = query.eq('status', status);
  if (urgency) query = query.eq('urgency', urgency);

  if (req.userHospitalName) {
    const filter = getHospitalFilter(req.userHospitalName);
    if (filter) {
      query = query.ilike('hospital_name', `%${filter}%`);
    } else if (req.userHospitalId) {
      query = query.eq('hospital_id', req.userHospitalId);
    }
  } else if (req.userHospitalId) {
    query = query.eq('hospital_id', req.userHospitalId);
  }

  const { data, error, count } = await query;
  if (error) {
    res.status(500).json({ success: false, error: error.message } as ApiResponse);
    return;
  }
  res.json({ success: true, data, meta: { total: count, page: Number(page), limit: Number(limit) } });
}

// GET /api/recipients/:id
export async function getRecipientById(req: Request, res: Response): Promise<void> {
  let query = supabase.from('recipients').select('*').eq('id', req.params.id);
  if (req.userHospitalName) {
    const filter = getHospitalFilter(req.userHospitalName);
    if (filter) {
      query = query.ilike('hospital_name', `%${filter}%`);
    } else if (req.userHospitalId) {
      query = query.eq('hospital_id', req.userHospitalId);
    }
  } else if (req.userHospitalId) {
    query = query.eq('hospital_id', req.userHospitalId);
  }

  const { data, error } = await query.single();
  if (error || !data) {
    res.status(404).json({ success: false, error: 'Recipient not found' } as ApiResponse);
    return;
  }
  res.json({ success: true, data } as ApiResponse<Recipient>);
}

// POST /api/recipients
export async function createRecipient(req: Request, res: Response): Promise<void> {
  const payload = { 
    ...req.body, 
    created_by: req.userId, 
    status: 'pending',
    hospital_name: req.userHospitalName || req.body.hospital_name
  };
  const { data, error } = await supabase.from('recipients').insert(payload).select().single();
  if (error) {
    res.status(400).json({ success: false, error: error.message } as ApiResponse);
    return;
  }
  res.status(201).json({ success: true, data, message: 'Recipient registered successfully' } as ApiResponse<Recipient>);
}

// PATCH /api/recipients/:id/approve  (admin only)
export async function approveRecipient(req: Request, res: Response): Promise<void> {
  const recipientId = req.params.id;

  // 1. Fetch recipient details from DB
  const { data: recipient, error: fetchError } = await supabase
    .from('recipients')
    .select('*')
    .eq('id', recipientId)
    .single();

  if (fetchError || !recipient) {
    res.status(404).json({ success: false, error: 'Recipient not found' } as ApiResponse);
    return;
  }

  if (req.userHospitalName && recipient.hospital_name) {
    const userHosp = getHospitalFilter(req.userHospitalName);
    const recipHosp = getHospitalFilter(recipient.hospital_name);
    if (userHosp !== recipHosp && req.userHospitalId && recipient.hospital_id !== req.userHospitalId) {
      res.status(403).json({ success: false, error: 'Access denied: Recipient belongs to another hospital' } as ApiResponse);
      return;
    }
  } else if (req.userHospitalId && recipient.hospital_id !== req.userHospitalId) {
    res.status(403).json({ success: false, error: 'Access denied: Recipient belongs to another hospital' } as ApiResponse);
    return;
  }

  if (recipient.status !== 'pending') {
    res.status(400).json({ success: false, error: `Recipient is already ${recipient.status}` } as ApiResponse);
    return;
  }

  try {
    // Generate a cryptographically secure hash of the recipient's identification details for GDPR compliance
    const nameHash = crypto
      .createHash('sha256')
      .update(`${recipient.id}-${recipient.name}-${recipient.hospital_name || 'OrganChain'}`)
      .digest('hex');

    // 2. Perform real on-chain transaction
    const txHash = await verifyRecipientOnChain(
      recipient.id,
      `0x${nameHash}`,
      recipient.required_organ,
      recipient.blood_group
    );

    // 3. Update recipient status and tx_hash in DB
    const { data: updatedRecipient, error: updateError } = await supabase
      .from('recipients')
      .update({ status: 'verified', verified_at: new Date().toISOString(), tx_hash: txHash })
      .eq('id', recipientId)
      .select()
      .single();

    if (updateError) {
      res.status(500).json({ success: false, error: `Failed to update database: ${updateError.message}` } as ApiResponse);
      return;
    }

    res.json({ success: true, data: updatedRecipient, message: 'Recipient approved — added to AI matching queue' } as ApiResponse<Recipient>);
  } catch (blockchainError: any) {
    console.error('Blockchain error in approveRecipient:', blockchainError);
    res.status(500).json({
      success: false,
      error: `Blockchain transaction failed: ${blockchainError.message || blockchainError}`
    } as ApiResponse);
  }
}

// PATCH /api/recipients/:id/reject  (admin only)
export async function rejectRecipient(req: Request, res: Response): Promise<void> {
  const recipientId = req.params.id;

  // Verify access first
  const { data: recipient } = await supabase.from('recipients').select('hospital_id, hospital_name').eq('id', recipientId).single();
  if (recipient) {
    if (req.userHospitalName && recipient.hospital_name) {
      const userHosp = getHospitalFilter(req.userHospitalName);
      const recipHosp = getHospitalFilter(recipient.hospital_name);
      if (userHosp !== recipHosp && req.userHospitalId && recipient.hospital_id !== req.userHospitalId) {
        res.status(403).json({ success: false, error: 'Access denied: Recipient belongs to another hospital' } as ApiResponse);
        return;
      }
    } else if (req.userHospitalId && recipient.hospital_id !== req.userHospitalId) {
      res.status(403).json({ success: false, error: 'Access denied: Recipient belongs to another hospital' } as ApiResponse);
      return;
    }
  }

  const { data, error } = await supabase
    .from('recipients')
    .update({ status: 'rejected' })
    .eq('id', recipientId)
    .select()
    .single();
  if (error) {
    res.status(400).json({ success: false, error: error.message } as ApiResponse);
    return;
  }
  res.json({ success: true, data, message: 'Recipient rejected' } as ApiResponse<Recipient>);
}
