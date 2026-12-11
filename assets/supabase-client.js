// COM-FSM Student Life — browser-safe Supabase client configuration.
// The publishable key is designed for public clients. Never place a service-role key here.
const SUPABASE_URL = "https://tahecyfdkpmiuzihcyrq.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_pYxiLwSdA6MpsBTj0gWLjw_aqHxU-Fq";

// Some privacy-restricted browsers throw while reading window.localStorage
// itself (not only while calling setItem). Resolve and probe each store inside
// its own try/catch so a blocked localStorage cannot prevent sessionStorage.
function getStudentLifeAuthStorage() {
  for (const storageName of ["localStorage", "sessionStorage"]) {
    try {
      const candidate = window[storageName];
      if (!candidate) continue;
      const probe = "__student_life_auth_storage_probe__";
      candidate.setItem(probe, "ok");
      const works = candidate.getItem(probe) === "ok";
      candidate.removeItem(probe);
      if (works) return candidate;
    } catch (_) {}
  }
  // If both stores are blocked, Supabase uses its in-memory fallback.
  return undefined;
}

const { createClient } = window.supabase;
const authStorage = getStudentLifeAuthStorage();
window.studentLifeSupabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
    storageKey: "comfsm-student-life-auth",
    ...(authStorage ? { storage: authStorage } : {})
  }
});
