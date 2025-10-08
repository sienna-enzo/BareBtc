import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type UserProfile = {
  id: string;
  address: string;
  created_at: string;
  updated_at: string;
  total_borrowed: number;
  total_lent: number;
  credit_score_history: number[];
};

export type LoanRecord = {
  id: string;
  user_id: string;
  amount: number;
  interest_rate: number;
  duration_days: number;
  issued_at: string;
  due_at: string;
  repaid_at: string | null;
  status: "active" | "repaid" | "defaulted";
  created_at: string;
};

export type LendingRecord = {
  id: string;
  user_id: string;
  amount: number;
  deposited_at: string;
  withdrawn_at: string | null;
  earnings: number;
  status: "active" | "withdrawn";
  created_at: string;
};
