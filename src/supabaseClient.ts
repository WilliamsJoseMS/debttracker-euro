import { createClient } from '@supabase/supabase-js';

// He añadido tus claves de Supabase directamente aquí para que puedas probarlo en tu ordenador.
const supabaseUrl = "https://jtzechycabfcecuotbpz.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp0emVjaHljYWJmY2VjdW90YnB6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjgxMzYzNTksImV4cCI6MjA4MzcxMjM1OX0.DcWdHaa5Gv79o74P1skQj-fez4AGZkOd4zA-Usd3HtQ";

if (!supabaseUrl || !supabaseKey) {
  alert("¡Atención! Faltan las credenciales de Supabase. La app no se conectará a la nube.");
}

export const supabase = createClient(supabaseUrl, supabaseKey);