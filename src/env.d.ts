/// <reference types="vite/client" />

// Provide a minimal declaration for InternalSupabaseKey used by @supabase typings
// This prevents tsc from erroring when checking single files outside of the full project config.
declare global {
  // supabase-js internal key alias used in generated types
  // it's a simple type alias; keeping it broad avoids strict coupling with generated types
  type InternalSupabaseKey = string
}

export {}
