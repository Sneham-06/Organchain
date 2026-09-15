import { Request, Response, NextFunction } from 'express';
import { supabase } from '../lib/supabase';

// Extend Express Request to include the authed user
declare global {
  namespace Express {
    interface Request {
      userId?: string;
      userRole?: string;
      userHospitalName?: string;
      userHospitalId?: string;
    }
  }
}

/**
 * Extracts the first word (alphanumeric) as a lowercase base string for matching.
 * E.g., 'Apollo Hospitals, Chennai' -> 'apollo', 'apollo hospitals' -> 'apollo', 'baptist' -> 'baptist'
 */
export function getHospitalFilter(hospitalName: string | null | undefined): string {
  if (!hospitalName) return '';
  const match = hospitalName.trim().match(/^([a-zA-Z0-9]+)/);
  return match ? match[1].toLowerCase() : hospitalName.trim().toLowerCase();
}

/**
 * Verifies the Supabase JWT from the Authorization header.
 * Attaches userId, userRole, userHospitalName, and userHospitalId to req.
 */
export async function authenticate(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    res.status(401).json({ success: false, error: 'Missing or invalid Authorization header' });
    return;
  }

  const token = authHeader.split(' ')[1];

  const { data: { user }, error } = await supabase.auth.getUser(token);
  if (error || !user) {
    res.status(401).json({ success: false, error: 'Invalid or expired token' });
    return;
  }

  // Fetch role, hospital_name, and hospital_id from profiles table
  const { data: profile } = await supabase
    .from('profiles')
    .select('role, hospital_name, hospital_id')
    .eq('id', user.id)
    .single();

  req.userId   = user.id;
  req.userRole = profile?.role ?? 'doctor';
  req.userHospitalName = profile?.hospital_name ?? undefined;
  req.userHospitalId   = profile?.hospital_id ?? undefined;
  next();
}

/**
 * Optionally verifies the Supabase JWT. 
 * Does not block the request if authentication is missing or invalid.
 */
export async function optionalAuthenticate(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    return next();
  }

  const token = authHeader.split(' ')[1];

  const { data: { user }, error } = await supabase.auth.getUser(token);
  if (error || !user) {
    return next();
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('role, hospital_name, hospital_id')
    .eq('id', user.id)
    .single();

  if (profile) {
    req.userId   = user.id;
    req.userRole = profile.role;
    req.userHospitalName = profile.hospital_name ?? undefined;
    req.userHospitalId   = profile.hospital_id ?? undefined;
  }
  next();
}

/**
 * Restricts a route to hospital_admin only.
 */
export function adminOnly(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  if (req.userRole !== 'hospital_admin') {
    res.status(403).json({ success: false, error: 'Access denied — Admin only' });
    return;
  }
  next();
}

