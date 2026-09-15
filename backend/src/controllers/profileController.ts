import { Request, Response } from 'express';
import { supabase } from '../lib/supabase';
import type { ApiResponse, Profile } from '../types';

// GET /api/profiles/me
export async function getMyProfile(req: Request, res: Response): Promise<void> {
  const { data, error } = await supabase
    .from('profiles').select('*').eq('id', req.userId).single();
  if (error || !data) {
    res.status(404).json({ success: false, error: 'Profile not found' } as ApiResponse);
    return;
  }
  res.json({ success: true, data } as ApiResponse<Profile>);
}

// PATCH /api/profiles/me
export async function updateMyProfile(req: Request, res: Response): Promise<void> {
  const { full_name, hospital_name, phone_number } = req.body;
  const { data, error } = await supabase
    .from('profiles')
    .update({ full_name, hospital_name, phone_number })
    .eq('id', req.userId)
    .select()
    .single();
  if (error) {
    res.status(400).json({ success: false, error: error.message } as ApiResponse);
    return;
  }
  res.json({ success: true, data, message: 'Profile updated' } as ApiResponse<Profile>);
}

// GET /api/profiles/hospitals
export async function getRegisteredHospitals(req: Request, res: Response): Promise<void> {
  const { data, error } = await supabase
    .from('profiles')
    .select('hospital_name')
    .not('hospital_name', 'is', null);

  if (error) {
    res.status(500).json({ success: false, error: error.message } as ApiResponse);
    return;
  }

  const names = Array.from(new Set(data.map((p: any) => p.hospital_name).filter(Boolean)));
  res.json({ success: true, data: names });
}
