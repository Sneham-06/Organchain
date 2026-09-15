// ─────────────────────────────────────────────────────────────
//  Shared TypeScript Types — OrganChain Backend
// ─────────────────────────────────────────────────────────────

export type UserRole = 'hospital_admin' | 'doctor';
export type DonorStatus = 'pending' | 'verified' | 'rejected';
export type RecipientStatus = 'pending' | 'verified' | 'rejected';
export type UrgencyLevel = 'critical' | 'high' | 'medium' | 'low';
export type MatchStatus = 'matched' | 'available' | 'waiting';
export type OrganType = 'Kidney' | 'Liver' | 'Heart' | 'Lung' | 'Pancreas';

// ── Donor ─────────────────────────────────────────────────────
export interface Donor {
  id: string;
  name: string;
  age: number;
  blood_group: string;
  organ: OrganType;
  hospital_id: string;
  hospital_name: string;
  smoking_status: string;
  medical_conditions: string;
  status: DonorStatus;
  registered_at: string;
  verified_at?: string;
  tx_hash?: string;
  created_by: string; // user id
}

// ── Recipient ─────────────────────────────────────────────────
export interface Recipient {
  id: string;
  name: string;
  blood_group: string;
  required_organ: OrganType;
  urgency: UrgencyLevel;
  waiting_time_days: number;
  medical_condition: string;
  hospital_id: string;
  hospital_name: string;
  status: RecipientStatus;
  registered_at: string;
  verified_at?: string;
  tx_hash?: string;
  created_by: string;
}

// ── AI Match ──────────────────────────────────────────────────
export interface MatchResult {
  donor_id: string;
  recipient_id: string;
  overall_score: number;
  blood_compatibility: number;
  tissue_match: number;
  organ_viability: number;
  urgency_score: number;
  wait_time_rank: number;
  created_at: string;
}

// ── Blockchain Transaction ────────────────────────────────────
export interface BlockchainTransaction {
  id: string;
  tx_hash: string;
  block_number: number;
  action: 'donor_verified' | 'recipient_verified' | 'match_confirmed' | 'organ_transferred';
  entity_id: string;
  entity_type: 'donor' | 'recipient' | 'match';
  performed_by: string;
  created_at: string;
}

// ── Profile ───────────────────────────────────────────────────
export interface Profile {
  id: string;
  full_name: string | null;
  role: UserRole;
  hospital_name: string | null;
  phone_number: string | null;
  created_at: string;
}

// ── API Response wrapper ──────────────────────────────────────
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// ── Pagination ────────────────────────────────────────────────
export interface PaginationQuery {
  page?: number;
  limit?: number;
}
