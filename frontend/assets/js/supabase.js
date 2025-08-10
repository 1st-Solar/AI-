// assets/js/supabase.js
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

// Initialize Supabase with error handling
const supabaseUrl = 'https://tdswsjzqxueepqnnrrbi.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRkc3dzanpxeHVlZXBxbm5ycmJpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ3NzYxMDYsImV4cCI6MjA3MDM1MjEwNn0.qwulyshbDTEyKD6Y2uvPq6WWX5VZiZhbJxhI-ClVNb8';

const supabase = createClient(supabaseUrl, supabaseKey);

// Verify connection
supabase.auth.getSession()
  .then(({ data }) => {
    console.log('Supabase connected successfully');
    if (data.session) {
      console.log('User session detected');
    }
  })
  .catch(error => {
    console.error('Supabase connection error:', error);
  });

export { supabase };
