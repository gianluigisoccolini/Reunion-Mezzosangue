import { createClient } from "@supabase/supabase-js";

// Questi due valori li trovi nel tuo progetto Supabase, sotto
// "Project Settings" → "API": "Project URL" e "anon public key".
// Vanno messi nel file .env (in locale) e nelle variabili d'ambiente di Vercel
// (quando pubblichi il sito) — MAI scritti direttamente qui dentro.
// Accetta anche l'indirizzo scritto "male" (es. con /rest/v1/ in fondo o spazi):
// Supabase vuole solo l'indirizzo base del progetto, tipo https://xxxx.supabase.co
const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL || "").trim().replace(/\/rest\/v1\/?$/, "").replace(/\/+$/, "");
const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || "").trim();

export const supabaseReady = !!(supabaseUrl && supabaseAnonKey);

export const supabase = supabaseReady
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;
