// src/services/supabaseClient.js

import { createClient } from '@supabase/supabase-js';

// Get these from your Supabase project settings
const supabaseUrl = "https://hihjoxxipnjueqlsmchk.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhpaGpveHhpcG5qdWVxbHNtY2hrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA0MDQ4MTIsImV4cCI6MjA3NTk4MDgxMn0.7MtWvVvWK5r2gxBYLzLHCG--a5fE5HLiz_JUBJJJAiA";

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables. Please check your .env file.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Helper function to check if user is authenticated
export const isAuthenticated = async () => {
  const { data: { session } } = await supabase.auth.getSession();
  return !!session;
};

// Helper function to get current user
export const getCurrentUser = async () => {
  const { data: { user } } = await supabase.auth.getUser();
  return user;
};