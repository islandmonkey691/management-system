// COM-FSM Student Life — browser-safe Supabase client configuration.
// The publishable key is designed for public clients. Never place a service-role key here.
const SUPABASE_URL = "https://tahecyfdkpmiuzihcyrq.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_pYxiLwSdA6MpsBTj0gWLjw_aqHxU-Fq";

// Use browser storage when available, with a first-party cookie backup.
// This keeps the Supabase session available when a browser clears or blocks
// localStorage between the login page and dashboard navigation.
function createStudentLifeAuthStorage() {
  const cookieName = "comfsm-student-life-auth";
  const readCookie = () => {
    try {
      const item = document.cookie.split("; ").find(part => part.startsWith(cookieName + "="));
      return item ? decodeURIComponent(item.slice(cookieName.length + 1)) : null;
    } catch (_) { return null; }
  };
  return {
    getItem(key) {
      try {
        const value = window.localStorage.getItem(key);
        if (value !== null) return value;
      } catch (_) {}
      try {
        const value = window.sessionStorage.getItem(key);
        if (value !== null) return value;
      } catch (_) {}
      return readCookie();
    },
    setItem(key, value) {
      let stored = false;
      try { window.localStorage.setItem(key, value); stored = true; } catch (_) {}
      try { window.sessionStorage.setItem(key, value); stored = true; } catch (_) {}
      try {
        document.cookie = cookieName + "=" + encodeURIComponent(value) + "; Path=/; Max-Age=2592000; SameSite=Lax; Secure";
        if (readCookie() === value) stored = true;
      } catch (_) {}
      if (!stored) throw new Error("This browser is blocking session storage and cookies. Allow site data for islandmonkey691.github.io, then try again.");
    },
    removeItem(key) {
      try { window.localStorage.removeItem(key); } catch (_) {}
      try { window.sessionStorage.removeItem(key); } catch (_) {}
      try { document.cookie = cookieName + "=; Path=/; Max-Age=0; SameSite=Lax; Secure"; } catch (_) {}
    }
  };
}

if (!window.supabase?.createClient) {
  throw new Error("Supabase sign-in library did not load. Check your internet connection and reload.");
}
window.studentLifeSupabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
    storageKey: "comfsm-student-life-auth",
    storage: createStudentLifeAuthStorage()
  }
});
