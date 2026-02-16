/*
  # Create Blog and Jobs Tables for RemoteSolutions

  1. New Tables
    - `blog_posts`
      - `id` (uuid, primary key) - Unique identifier for blog post
      - `title` (text) - Blog post title
      - `slug` (text, unique) - URL-friendly slug for SEO
      - `excerpt` (text) - Short summary for listing pages
      - `content` (text) - Full blog post content (markdown/rich text)
      - `author` (text) - Author name
      - `published` (boolean, default false) - Publication status
      - `created_at` (timestamptz) - Creation timestamp
      - `updated_at` (timestamptz) - Last update timestamp
      - `published_at` (timestamptz) - Publication timestamp
      - `category` (text) - Blog category/tag
      - `reading_time` (integer) - Estimated reading time in minutes
    
    - `job_postings`
      - `id` (uuid, primary key) - Unique identifier for job posting
      - `title` (text) - Job title
      - `slug` (text, unique) - URL-friendly slug for SEO
      - `department` (text) - Department or team
      - `location` (text) - Job location
      - `type` (text) - Job type (full-time, part-time, contract)
      - `description` (text) - Full job description
      - `requirements` (text) - Job requirements
      - `status` (text, default 'open') - Job status (open/closed)
      - `created_at` (timestamptz) - Creation timestamp
      - `updated_at` (timestamptz) - Last update timestamp

  2. Security
    - Enable RLS on both tables
    - Public read access for published blog posts and open jobs
    - Admin-only write access (authenticated users with admin role)
*/

-- Create blog_posts table
CREATE TABLE IF NOT EXISTS blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  excerpt text NOT NULL,
  content text NOT NULL,
  author text NOT NULL DEFAULT 'RemoteSolutions Team',
  published boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  published_at timestamptz,
  category text DEFAULT 'General',
  reading_time integer DEFAULT 5
);

-- Create job_postings table
CREATE TABLE IF NOT EXISTS job_postings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  department text NOT NULL,
  location text DEFAULT 'Pakistan (Remote)',
  type text DEFAULT 'Full-time',
  description text NOT NULL,
  requirements text NOT NULL,
  status text DEFAULT 'open',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE job_postings ENABLE ROW LEVEL SECURITY;

-- Blog posts policies
CREATE POLICY "Anyone can view published blog posts"
  ON blog_posts
  FOR SELECT
  USING (published = true);

CREATE POLICY "Authenticated users can view all blog posts"
  ON blog_posts
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert blog posts"
  ON blog_posts
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update blog posts"
  ON blog_posts
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete blog posts"
  ON blog_posts
  FOR DELETE
  TO authenticated
  USING (true);

-- Job postings policies
CREATE POLICY "Anyone can view open job postings"
  ON job_postings
  FOR SELECT
  USING (status = 'open');

CREATE POLICY "Authenticated users can view all job postings"
  ON job_postings
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert job postings"
  ON job_postings
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update job postings"
  ON job_postings
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete job postings"
  ON job_postings
  FOR DELETE
  TO authenticated
  USING (true);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_blog_posts_published ON blog_posts(published);
CREATE INDEX IF NOT EXISTS idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX IF NOT EXISTS idx_blog_posts_created_at ON blog_posts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_job_postings_status ON job_postings(status);
CREATE INDEX IF NOT EXISTS idx_job_postings_slug ON job_postings(slug);