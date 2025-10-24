/*
  # Initial Schema for ISEP Platform

  ## Overview
  This migration creates the complete database schema for the ISEP internal communication and services platform.

  ## New Tables

  ### 1. profiles
  - `id` (uuid, primary key) - Links to auth.users
  - `email` (text, unique) - User email
  - `full_name` (text) - Student/staff full name
  - `student_number` (text, unique) - Student identification number
  - `role` (text) - User role: student, teacher, admin
  - `program` (text) - Study program/specialization
  - `phone` (text) - Contact phone number
  - `avatar_url` (text) - Profile picture URL
  - `bio` (text) - User biography
  - `created_at` (timestamptz) - Account creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 2. services
  - `id` (uuid, primary key) - Service identifier
  - `user_id` (uuid) - Service provider
  - `title` (text) - Service title
  - `description` (text) - Detailed description
  - `category` (text) - Service category
  - `price_range` (text) - Price information
  - `location` (text) - Service location
  - `available` (boolean) - Availability status
  - `rating_avg` (numeric) - Average rating
  - `rating_count` (integer) - Number of ratings
  - `created_at` (timestamptz) - Creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 3. service_reviews
  - `id` (uuid, primary key) - Review identifier
  - `service_id` (uuid) - Referenced service
  - `user_id` (uuid) - Reviewer
  - `rating` (integer) - Rating 1-5
  - `comment` (text) - Review text
  - `created_at` (timestamptz) - Review timestamp

  ### 4. announcements
  - `id` (uuid, primary key) - Announcement identifier
  - `author_id` (uuid) - Author (admin/teacher)
  - `title` (text) - Announcement title
  - `content` (text) - Announcement content
  - `category` (text) - Category: general, academic, administrative, event
  - `priority` (text) - Priority: normal, important, urgent
  - `published` (boolean) - Publication status
  - `created_at` (timestamptz) - Creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 5. events
  - `id` (uuid, primary key) - Event identifier
  - `title` (text) - Event title
  - `description` (text) - Event description
  - `category` (text) - Event type
  - `location` (text) - Event location
  - `start_time` (timestamptz) - Start date/time
  - `end_time` (timestamptz) - End date/time
  - `max_participants` (integer) - Maximum capacity
  - `current_participants` (integer) - Current registrations
  - `created_by` (uuid) - Event creator
  - `created_at` (timestamptz) - Creation timestamp

  ### 6. event_registrations
  - `id` (uuid, primary key) - Registration identifier
  - `event_id` (uuid) - Referenced event
  - `user_id` (uuid) - Registered user
  - `status` (text) - Registration status
  - `registered_at` (timestamptz) - Registration timestamp

  ### 7. bus_routes
  - `id` (uuid, primary key) - Route identifier
  - `name` (text) - Route name
  - `departure_time` (time) - Scheduled departure
  - `arrival_time` (time) - Scheduled arrival
  - `departure_location` (text) - Starting point
  - `arrival_location` (text) - Destination
  - `capacity` (integer) - Bus capacity
  - `active` (boolean) - Route active status

  ### 8. bus_reservations
  - `id` (uuid, primary key) - Reservation identifier
  - `route_id` (uuid) - Referenced route
  - `user_id` (uuid) - Student making reservation
  - `date` (date) - Travel date
  - `status` (text) - Reservation status
  - `created_at` (timestamptz) - Reservation timestamp

  ### 9. bus_tracking
  - `id` (uuid, primary key) - Tracking record identifier
  - `route_id` (uuid) - Referenced route
  - `current_location` (text) - Current location description
  - `latitude` (numeric) - GPS latitude
  - `longitude` (numeric) - GPS longitude
  - `estimated_arrival` (timestamptz) - ETA
  - `status` (text) - Bus status
  - `updated_at` (timestamptz) - Last update timestamp

  ## Security
  - RLS enabled on all tables
  - Users can read their own profile
  - Users can update their own profile
  - Users can create and read services
  - Service owners can update/delete their services
  - All users can read announcements
  - Only admins can create announcements
  - All users can read events
  - Users can register for events
  - All users can read bus information
  - Users can manage their own reservations
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  full_name text NOT NULL,
  student_number text UNIQUE,
  role text NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'teacher', 'admin')),
  program text,
  phone text,
  avatar_url text,
  bio text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create services table
CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL,
  price_range text,
  location text,
  available boolean DEFAULT true,
  rating_avg numeric(3,2) DEFAULT 0,
  rating_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create service_reviews table
CREATE TABLE IF NOT EXISTS service_reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  service_id uuid REFERENCES services(id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment text,
  created_at timestamptz DEFAULT now(),
  UNIQUE(service_id, user_id)
);

-- Create announcements table
CREATE TABLE IF NOT EXISTS announcements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  author_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL,
  content text NOT NULL,
  category text NOT NULL DEFAULT 'general' CHECK (category IN ('general', 'academic', 'administrative', 'event')),
  priority text NOT NULL DEFAULT 'normal' CHECK (priority IN ('normal', 'important', 'urgent')),
  published boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create events table
CREATE TABLE IF NOT EXISTS events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL,
  location text NOT NULL,
  start_time timestamptz NOT NULL,
  end_time timestamptz NOT NULL,
  max_participants integer,
  current_participants integer DEFAULT 0,
  created_by uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create event_registrations table
CREATE TABLE IF NOT EXISTS event_registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id uuid REFERENCES events(id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  status text NOT NULL DEFAULT 'confirmed' CHECK (status IN ('confirmed', 'cancelled', 'waitlist')),
  registered_at timestamptz DEFAULT now(),
  UNIQUE(event_id, user_id)
);

-- Create bus_routes table
CREATE TABLE IF NOT EXISTS bus_routes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  departure_time time NOT NULL,
  arrival_time time NOT NULL,
  departure_location text NOT NULL,
  arrival_location text NOT NULL,
  capacity integer NOT NULL DEFAULT 50,
  active boolean DEFAULT true
);

-- Create bus_reservations table
CREATE TABLE IF NOT EXISTS bus_reservations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  route_id uuid REFERENCES bus_routes(id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  date date NOT NULL,
  status text NOT NULL DEFAULT 'confirmed' CHECK (status IN ('confirmed', 'cancelled')),
  created_at timestamptz DEFAULT now(),
  UNIQUE(route_id, user_id, date)
);

-- Create bus_tracking table
CREATE TABLE IF NOT EXISTS bus_tracking (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  route_id uuid REFERENCES bus_routes(id) ON DELETE CASCADE NOT NULL,
  current_location text NOT NULL,
  latitude numeric(10,8),
  longitude numeric(11,8),
  estimated_arrival timestamptz,
  status text NOT NULL DEFAULT 'on_time' CHECK (status IN ('on_time', 'delayed', 'arrived')),
  updated_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE announcements ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE event_registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE bus_routes ENABLE ROW LEVEL SECURITY;
ALTER TABLE bus_reservations ENABLE ROW LEVEL SECURITY;
ALTER TABLE bus_tracking ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view all profiles"
  ON profiles FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Services policies
CREATE POLICY "Anyone can view available services"
  ON services FOR SELECT
  TO authenticated
  USING (available = true OR user_id = auth.uid());

CREATE POLICY "Users can create services"
  ON services FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own services"
  ON services FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own services"
  ON services FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Service reviews policies
CREATE POLICY "Anyone can view reviews"
  ON service_reviews FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can create reviews"
  ON service_reviews FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own reviews"
  ON service_reviews FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own reviews"
  ON service_reviews FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Announcements policies
CREATE POLICY "Anyone can view published announcements"
  ON announcements FOR SELECT
  TO authenticated
  USING (published = true);

CREATE POLICY "Admins and teachers can create announcements"
  ON announcements FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role IN ('admin', 'teacher')
    )
  );

CREATE POLICY "Authors can update own announcements"
  ON announcements FOR UPDATE
  TO authenticated
  USING (auth.uid() = author_id)
  WITH CHECK (auth.uid() = author_id);

CREATE POLICY "Authors can delete own announcements"
  ON announcements FOR DELETE
  TO authenticated
  USING (auth.uid() = author_id);

-- Events policies
CREATE POLICY "Anyone can view events"
  ON events FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admins and teachers can create events"
  ON events FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role IN ('admin', 'teacher')
    )
  );

CREATE POLICY "Creators can update own events"
  ON events FOR UPDATE
  TO authenticated
  USING (auth.uid() = created_by)
  WITH CHECK (auth.uid() = created_by);

CREATE POLICY "Creators can delete own events"
  ON events FOR DELETE
  TO authenticated
  USING (auth.uid() = created_by);

-- Event registrations policies
CREATE POLICY "Users can view own registrations"
  ON event_registrations FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create registrations"
  ON event_registrations FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own registrations"
  ON event_registrations FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own registrations"
  ON event_registrations FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Bus routes policies
CREATE POLICY "Anyone can view active routes"
  ON bus_routes FOR SELECT
  TO authenticated
  USING (active = true);

CREATE POLICY "Admins can manage routes"
  ON bus_routes FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

-- Bus reservations policies
CREATE POLICY "Users can view own reservations"
  ON bus_reservations FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create reservations"
  ON bus_reservations FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own reservations"
  ON bus_reservations FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own reservations"
  ON bus_reservations FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Bus tracking policies
CREATE POLICY "Anyone can view bus tracking"
  ON bus_tracking FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admins can manage bus tracking"
  ON bus_tracking FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_services_user_id ON services(user_id);
CREATE INDEX IF NOT EXISTS idx_services_category ON services(category);
CREATE INDEX IF NOT EXISTS idx_service_reviews_service_id ON service_reviews(service_id);
CREATE INDEX IF NOT EXISTS idx_announcements_created_at ON announcements(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_events_start_time ON events(start_time);
CREATE INDEX IF NOT EXISTS idx_event_registrations_event_id ON event_registrations(event_id);
CREATE INDEX IF NOT EXISTS idx_bus_reservations_date ON bus_reservations(date);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers for updated_at
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_services_updated_at BEFORE UPDATE ON services
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_announcements_updated_at BEFORE UPDATE ON announcements
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
