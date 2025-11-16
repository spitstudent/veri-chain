import { createClient } from '@supabase/supabase-js';
import type { Block } from '../types';

// Define a type for your database schema
interface Database {
  public: {
    Tables: {
      blocks: {
        Row: Block; // The type of a row in your table
        Insert: Block; // The type to insert a new row
        Update: Partial<Block>; // The type to update a row
      };
    };
  };
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error("Supabase URL and Anon Key must be defined in environment variables.");
}

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);
