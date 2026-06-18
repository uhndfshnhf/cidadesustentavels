import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey || supabaseUrl.includes('sua-url-do-supabase') || supabaseAnonKey.includes('sua-anon-key-do-supabase')) {
    console.warn(
        'Supabase: A URL ou a Anon Key do Supabase não estão configuradas corretamente no arquivo .env. ' +
        'Por favor, configure-as antes de interagir com o banco de dados.'
    );
}

export const supabase = createClient(
    supabaseUrl || 'https://placeholder.supabase.co',
    supabaseAnonKey || 'placeholder'
);
