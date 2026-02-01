-- LearnSync AI Database Schema
-- Run this in Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- 1. PROFILES TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    display_name TEXT NOT NULL CHECK (char_length(display_name) <= 64),
    onboarding_complete BOOLEAN DEFAULT FALSE NOT NULL,
    current_streak_days INTEGER DEFAULT 0 NOT NULL,
    last_activity_date DATE,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- RLS Policies for profiles
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
    ON profiles FOR SELECT
    USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
    ON profiles FOR UPDATE
    USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
    ON profiles FOR INSERT
    WITH CHECK (auth.uid() = id);

-- =====================================================
-- 2. ROADMAPS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS roadmaps (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    goal TEXT NOT NULL CHECK (char_length(goal) <= 200),
    skill_level TEXT NOT NULL CHECK (skill_level IN ('beginner', 'intermediate', 'advanced')),
    quiz_results JSONB,
    modules JSONB NOT NULL,
    status TEXT DEFAULT 'active' NOT NULL CHECK (status IN ('active', 'completed', 'paused')),
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Index for faster queries
CREATE INDEX idx_roadmaps_user_id ON roadmaps(user_id);
CREATE INDEX idx_roadmaps_status ON roadmaps(status);

-- RLS Policies for roadmaps
ALTER TABLE roadmaps ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own roadmaps"
    ON roadmaps FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own roadmaps"
    ON roadmaps FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own roadmaps"
    ON roadmaps FOR UPDATE
    USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own roadmaps"
    ON roadmaps FOR DELETE
    USING (auth.uid() = user_id);

-- =====================================================
-- 3. STEP_PROGRESS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS step_progress (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    roadmap_id UUID NOT NULL REFERENCES roadmaps(id) ON DELETE CASCADE,
    module_index INTEGER NOT NULL,
    step_index INTEGER NOT NULL,
    step_type TEXT NOT NULL CHECK (step_type IN ('lesson', 'flashcard', 'qa', 'project')),
    status TEXT DEFAULT 'not_started' NOT NULL CHECK (status IN ('not_started', 'in_progress', 'completed')),
    lesson_current_page INTEGER,
    lesson_help_count INTEGER DEFAULT 0,
    completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    UNIQUE(user_id, roadmap_id, module_index, step_index)
);

-- Indexes for faster queries
CREATE INDEX idx_step_progress_user_id ON step_progress(user_id);
CREATE INDEX idx_step_progress_roadmap_id ON step_progress(roadmap_id);
CREATE INDEX idx_step_progress_user_roadmap ON step_progress(user_id, roadmap_id);

-- RLS Policies for step_progress
ALTER TABLE step_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own progress"
    ON step_progress FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own progress"
    ON step_progress FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own progress"
    ON step_progress FOR UPDATE
    USING (auth.uid() = user_id);

-- =====================================================
-- 4. PROJECT_SUBMISSIONS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS project_submissions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    roadmap_id UUID NOT NULL REFERENCES roadmaps(id) ON DELETE CASCADE,
    module_index INTEGER NOT NULL,
    step_index INTEGER NOT NULL,
    attempt_number INTEGER NOT NULL CHECK (attempt_number BETWEEN 1 AND 3),
    submission_text TEXT NOT NULL,
    ai_feedback JSONB,
    passed BOOLEAN,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Indexes for faster queries
CREATE INDEX idx_project_submissions_user_id ON project_submissions(user_id);
CREATE INDEX idx_project_submissions_roadmap_id ON project_submissions(roadmap_id);

-- RLS Policies for project_submissions
ALTER TABLE project_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own submissions"
    ON project_submissions FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own submissions"
    ON project_submissions FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- =====================================================
-- 5. AI_CONTENT_CACHE TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS ai_content_cache (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    roadmap_id UUID NOT NULL REFERENCES roadmaps(id) ON DELETE CASCADE,
    module_index INTEGER NOT NULL,
    step_index INTEGER NOT NULL,
    content_type TEXT NOT NULL CHECK (content_type IN ('lesson_pages', 'flashcards', 'project_brief', 'help_explanation')),
    content JSONB NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    UNIQUE(roadmap_id, module_index, step_index, content_type)
);

-- Indexes for faster queries
CREATE INDEX idx_ai_content_cache_roadmap_id ON ai_content_cache(roadmap_id);

-- RLS Policies for ai_content_cache
ALTER TABLE ai_content_cache ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view cached content for own roadmaps"
    ON ai_content_cache FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM roadmaps
            WHERE roadmaps.id = ai_content_cache.roadmap_id
            AND roadmaps.user_id = auth.uid()
        )
    );

CREATE POLICY "System can insert cached content"
    ON ai_content_cache FOR INSERT
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM roadmaps
            WHERE roadmaps.id = ai_content_cache.roadmap_id
            AND roadmaps.user_id = auth.uid()
        )
    );

-- =====================================================
-- TRIGGERS FOR UPDATED_AT
-- =====================================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for profiles
CREATE TRIGGER update_profiles_updated_at
    BEFORE UPDATE ON profiles
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Trigger for roadmaps
CREATE TRIGGER update_roadmaps_updated_at
    BEFORE UPDATE ON roadmaps
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- FUNCTION TO CREATE PROFILE ON SIGNUP
-- =====================================================

-- Function to create profile when user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, display_name)
    VALUES (
        NEW.id,
        COALESCE(NEW.raw_user_meta_data->>'display_name', 'Learner')
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile on user creation
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_new_user();

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================

-- Run these to verify the setup:
-- SELECT * FROM profiles;
-- SELECT * FROM roadmaps;
-- SELECT * FROM step_progress;
-- SELECT * FROM project_submissions;
-- SELECT * FROM ai_content_cache;
