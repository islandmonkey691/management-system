// COM-FSM Student Life — browser-safe Supabase client configuration.
// The publishable key is designed for public clients. Never place a service-role key here.
const SUPABASE_URL = "https://tahecyfdkpmiuzihcyrq.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_pYxiLwSdA6MpsBTj0gWLjw_aqHxU-Fq";

const { createClient } = window.supabase;
window.studentLifeSupabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
    storageKey: "comfsm-student-life-auth"
  }
});
