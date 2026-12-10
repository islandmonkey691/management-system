// COM-FSM Student Life — browser-safe Supabase client configuration.
// The publishable key is designed for public clients. Never place a service-role key here.
const SUPABASE_URL = "https://tahecyfdkpmiuzihcyrq.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_pYxiLwSdA6MpsBTj0gWLjw_aqHxU-Fq";

// iOS in-app browsers and privacy-restricted browsers can expose localStorage
// but reject writes. Supabase then falls back to in-memory storage, which is
// lost when login navigates from admin.html to dashboard.html. Probe storage
// before creating the client and use sessionStorage as a same-tab fallback.
function getStudentLifeAuthStorage() {
  for (const candidate of [window.localStorage, window.sessionStorage]) {
    try {
      const probe = "__student_life_auth_storage_probe__";
      candidate.setItem(probe, "ok");
      const works = candidate.getItem(probe) === "ok";
      candidate.removeItem(probe);
      if (works) return candidate;
    } catch (_) {}
  }
  return undefined; // Supabase will use its safe in-memory fallback.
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
