// assets/js/auth.js

// Modern Supabase v2 initialization - UPDATED VERSION
const supabaseUrl = 'https://tdswsjzqxueepqnnrrbi.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRkc3dzanpxeHVlZXBxbm5ycmJpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ3NzYxMDYsImV4cCI6MjA3MDM1MjEwNn0.qwulyshbDTEyKD6Y2uvPq6WWX5VZiZhbJxhI-ClVNb8';

// Initialize Supabase first
const supabase = supabase.createClient(supabaseUrl, supabaseKey);

// Then export for use in other files
window.supabase = supabase;

// One-line login handler - KEEP YOUR ORIGINAL CODE
document.getElementById('login-form').onsubmit = async (e) => {
  e.preventDefault()
  const { error } = await supabase.auth.signInWithPassword({
    email: e.target.email.value,
    password: e.target.password.value
  })
  error ? alert(error.message) : location.href = '/dashboard.html'
}
