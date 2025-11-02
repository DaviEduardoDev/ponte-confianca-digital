import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://popalpcaknkxdbsggjih.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBvcGFscGNha25reGRic2dnamloIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIwODQxNzgsImV4cCI6MjA3NzY2MDE3OH0.wNUX7ZK6ssElhzS-96ILm19ufmxzmOg6pB0JWqJmtNI'

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Import the supabase client like this:
// import { supabase } from "@/integrations/supabase/client";
