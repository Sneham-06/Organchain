import { Request, Response } from 'express';
import { supabase } from '../lib/supabase';
import type { ApiResponse, Donor } from '../types';
import { verifyDonorOnChain } from '../lib/blockchain';
import { getHospitalFilter } from '../middleware/auth';
import crypto from 'crypto';

// GET /api/donors?status=pending
export async function getDonors(req: Request, res: Response): Promise<void> {
  const { status, page = 1, limit = 20 } = req.query;
  const from = (Number(page) - 1) * Number(limit);
  const to = from + Number(limit) - 1;

  let query = supabase.from('donors').select('*', { count: 'exact' }).range(from, to);
  if (status) query = query.eq('status', status);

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

// GET /api/donors/:id
export async function getDonorById(req: Request, res: Response): Promise<void> {
  let query = supabase.from('donors').select('*').eq('id', req.params.id);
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
    res.status(404).json({ success: false, error: 'Donor not found' } as ApiResponse);
    return;
  }
  res.json({ success: true, data } as ApiResponse<Donor>);
}

// POST /api/donors
export async function createDonor(req: Request, res: Response): Promise<void> {
  const payload = {
    ...req.body,
    created_by: req.userId,
    status: 'pending',
    hospital_name: req.userHospitalName || req.body.hospital_name
  };
  const { data, error } = await supabase.from('donors').insert(payload).select().single();
  if (error) {
    res.status(400).json({ success: false, error: error.message } as ApiResponse);
    return;
  }
  res.status(201).json({ success: true, data, message: 'Donor registered successfully' } as ApiResponse<Donor>);
}

// PATCH /api/donors/:id/approve  (admin only)
export async function approveDonor(req: Request, res: Response): Promise<void> {
  const donorId = req.params.id;

  // 1. Fetch donor details from DB
  const { data: donor, error: fetchError } = await supabase
    .from('donors')
    .select('*')
    .eq('id', donorId)
    .single();

  if (fetchError || !donor) {
    res.status(404).json({ success: false, error: 'Donor not found' } as ApiResponse);
    return;
  }

  if (req.userHospitalName && donor.hospital_name) {
    const userHosp = getHospitalFilter(req.userHospitalName);
    const donorHosp = getHospitalFilter(donor.hospital_name);
    if (userHosp !== donorHosp && req.userHospitalId && donor.hospital_id !== req.userHospitalId) {
      res.status(403).json({ success: false, error: 'Access denied: Donor belongs to another hospital' } as ApiResponse);
      return;
    }
  } else if (req.userHospitalId && donor.hospital_id !== req.userHospitalId) {
    res.status(403).json({ success: false, error: 'Access denied: Donor belongs to another hospital' } as ApiResponse);
    return;
  }

  if (donor.status !== 'pending') {
    res.status(400).json({ success: false, error: `Donor is already ${donor.status}` } as ApiResponse);
    return;
  }

  try {
    // 2. Perform real on-chain transaction
    const txHash = await verifyDonorOnChain(
      donor.id,
      donor.name,
      donor.organ,
      donor.blood_group
    );

    // 3. Update donor status and tx_hash in DB
    const { data: updatedDonor, error: updateError } = await supabase
      .from('donors')
      .update({ status: 'verified', verified_at: new Date().toISOString(), tx_hash: txHash })
      .eq('id', donorId)
      .select()
      .single();

    if (updateError) {
      res.status(500).json({ success: false, error: `Failed to update database: ${updateError.message}` } as ApiResponse);
      return;
    }

    res.json({ success: true, data: updatedDonor, message: 'Donor approved and recorded on blockchain' } as ApiResponse<Donor>);
  } catch (blockchainError: any) {
    console.error('Blockchain error in approveDonor:', blockchainError);
    res.status(500).json({
      success: false,
      error: `Blockchain transaction failed: ${blockchainError.message || blockchainError}`
    } as ApiResponse);
  }
}

// PATCH /api/donors/:id/reject  (admin only)
export async function rejectDonor(req: Request, res: Response): Promise<void> {
  const donorId = req.params.id;

  // Verify access first
  const { data: donor } = await supabase.from('donors').select('hospital_id, hospital_name').eq('id', donorId).single();
  if (donor) {
    if (req.userHospitalName && donor.hospital_name) {
      const userHosp = getHospitalFilter(req.userHospitalName);
      const donorHosp = getHospitalFilter(donor.hospital_name);
      if (userHosp !== donorHosp && req.userHospitalId && donor.hospital_id !== req.userHospitalId) {
        res.status(403).json({ success: false, error: 'Access denied: Donor belongs to another hospital' } as ApiResponse);
        return;
      }
    } else if (req.userHospitalId && donor.hospital_id !== req.userHospitalId) {
      res.status(403).json({ success: false, error: 'Access denied: Donor belongs to another hospital' } as ApiResponse);
      return;
    }
  }

  const { data, error } = await supabase
    .from('donors')
    .update({ status: 'rejected' })
    .eq('id', donorId)
    .select()
    .single();
  if (error) {
    res.status(400).json({ success: false, error: error.message } as ApiResponse);
    return;
  }
  res.json({ success: true, data, message: 'Donor rejected' } as ApiResponse<Donor>);
}
