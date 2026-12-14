// Configuración de la nube (Supabase). Si no hay URL y clave, el juego funciona igual, solo en el dispositivo (sin botón de cuenta).
// La clave «anon» de Supabase es pública por diseño: la seguridad la da la política RLS de docs/nube-supabase.md.
// Se define al compilar con las variables VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY (ver docs/nube-supabase.md).
export const NUBE={
 url:(import.meta.env&&import.meta.env.VITE_SUPABASE_URL)||'',
 key:(import.meta.env&&import.meta.env.VITE_SUPABASE_ANON_KEY)||''}
