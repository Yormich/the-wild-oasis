import { createClient } from "@supabase/supabase-js";
export const supabaseUrl = "https://pjstcebmzmdsvcqdqoak.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBqc3RjZWJtem1kc3ZjcWRxb2FrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA1NjY3NjgsImV4cCI6MjA3NjE0Mjc2OH0.AUNNf4ccF9erDWzguIFScuLrGbG_GAxAWujQFP6Gqps";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
