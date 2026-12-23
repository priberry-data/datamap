// Generated-style Supabase types (fake).
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: { id: string; full_name: string | null; email: string | null; phone: string | null; date_of_birth: string | null; avatar_url: string | null; email_verified: boolean | null; created_at: string | null };
        Insert: { id: string; full_name?: string | null };
        Update: { full_name?: string | null };
      };
      leads: {
        Row: { id: number; email: string; whatsapp: string | null; city: string | null; source: string | null };
        Insert: { email: string };
        Update: { email?: string };
      };
    };
    Views: {
      public_profiles: { Row: { id: string | null; full_name: string | null; email: string | null } };
    };
  };
};
