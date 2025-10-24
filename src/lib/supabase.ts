import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Profile = {
  id: string;
  email: string;
  full_name: string;
  student_number: string | null;
  role: 'student' | 'teacher' | 'admin';
  program: string | null;
  phone: string | null;
  avatar_url: string | null;
  bio: string | null;
  created_at: string;
  updated_at: string;
};

export type Service = {
  id: string;
  user_id: string;
  title: string;
  description: string;
  category: string;
  price_range: string | null;
  location: string | null;
  available: boolean;
  rating_avg: number;
  rating_count: number;
  created_at: string;
  updated_at: string;
  profiles?: Profile;
};

export type Announcement = {
  id: string;
  author_id: string;
  title: string;
  content: string;
  category: 'general' | 'academic' | 'administrative' | 'event';
  priority: 'normal' | 'important' | 'urgent';
  published: boolean;
  created_at: string;
  updated_at: string;
  profiles?: Profile;
};

export type Event = {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  start_time: string;
  end_time: string;
  max_participants: number | null;
  current_participants: number;
  created_by: string;
  created_at: string;
  profiles?: Profile;
};

export type BusRoute = {
  id: string;
  name: string;
  departure_time: string;
  arrival_time: string;
  departure_location: string;
  arrival_location: string;
  capacity: number;
  active: boolean;
};

export type BusReservation = {
  id: string;
  route_id: string;
  user_id: string;
  date: string;
  status: 'confirmed' | 'cancelled';
  created_at: string;
  bus_routes?: BusRoute;
};
