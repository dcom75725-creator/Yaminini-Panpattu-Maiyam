export const SUPABASE_URL = "";
export const SUPABASE_ANON_KEY = "";
export const ADMIN_EMAIL = "";
export const STORAGE_BUCKET = "community-photos";

export const isSupabaseConfigured =
    SUPABASE_URL.length > 0 &&
    SUPABASE_ANON_KEY.length > 0 &&
    ADMIN_EMAIL.length > 0;
