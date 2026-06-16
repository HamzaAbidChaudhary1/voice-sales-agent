import os
from supabase import create_client, Client
from .config import settings

def get_supabase_client() -> Client:
    return create_client(settings.SUPABASE_URL, settings.SUPABASE_SERVICE_ROLE_KEY)

# SQL for creating the table
"""
-- Create calls table
CREATE TABLE calls (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz DEFAULT now(),
  status text NOT NULL, -- 'completed', 'failed', 'no-answer', 'busy'
  from_number text NOT NULL,
  to_number text NOT NULL,
  start_time timestamptz,
  duration_seconds int4 DEFAULT 0,
  transcript jsonb DEFAULT '[]', -- Array of {speaker, text, timestamp_offset}
  recording_url text,
  outcome text, -- 'interested', 'demo-booked', 'not-interested', 'voicemail', 'opt-out'
  notes text
);

-- Create storage bucket
-- Run this in Supabase Dashboard -> Storage
-- bucket name: 'call-recordings'
-- set to public or use signed URLs
"""
