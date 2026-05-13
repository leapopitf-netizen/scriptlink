import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://trvkyyaeygmafvcqalvl.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRydmt5eWFleWdtYWZ2Y3FhbHZsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg2NzkyMTcsImV4cCI6MjA5NDI1NTIxN30.Y3eTni59xO8CyBm14fBME6bWlewo9GWc0Az43LR95RE"

export const supabase = createClient(supabaseUrl, supabaseKey);
