// COM-FSM Student Life — browser-safe Supabase client configuration.
// Use the Supabase SDK's standard browser storage. A custom cookie/localStorage
// fallback can return stale tokens when one storage backend is blocked.
const SUPABASE_URL = "https://tahecyfdkpmiuzihcyrq.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_pYxiLwSdA6MpsBTj0gWLjw_aqHxU-Fq";

if (!window.supabase?.createClient) {
  throw new Error("Supabase sign-in library did not load. Check your internet connection and reload.");
}

window.studentLifeSupabase = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      // New storage key deliberately isolates the app from any stale session
      // written by the previous custom storage implementation.
      storageKey: "comfsm-student-life-auth-v2"
    }
  }
);
