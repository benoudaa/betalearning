import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://nifcjkbegdujzsumzhpu.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5pZmNqa2JlZ2R1anpzdW16aHB1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMzNzY1ODcsImV4cCI6MjA3ODk1MjU4N30.z2sjkIwzVVCPdG0CwuvC1XnHuFW-Wx4WDnfFMkdlQTU';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };