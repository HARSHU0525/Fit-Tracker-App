-- Location: supabase/migrations/20241229071413_fitness_tracker_schema.sql
-- Schema Analysis: No existing schema found
-- Integration Type: Complete fitness tracking system
-- Dependencies: auth.users (Supabase provided)

-- 1. Create Enums
CREATE TYPE public.user_role AS ENUM ('admin', 'premium', 'free');
CREATE TYPE public.fitness_level AS ENUM ('beginner', 'intermediate', 'advanced');
CREATE TYPE public.goal_type AS ENUM ('weight_loss', 'muscle_gain', 'endurance', 'strength', 'maintenance');
CREATE TYPE public.exercise_category AS ENUM ('cardio', 'strength', 'flexibility', 'balance', 'sports');
CREATE TYPE public.achievement_status AS ENUM ('locked', 'in_progress', 'completed');

-- 2. Core user profiles table
CREATE TABLE public.user_profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    role public.user_role DEFAULT 'free'::public.user_role,
    fitness_level public.fitness_level DEFAULT 'beginner'::public.fitness_level,
    date_of_birth DATE,
    height_cm INTEGER,
    weight_kg DECIMAL(5,2),
    goal_type public.goal_type DEFAULT 'maintenance'::public.goal_type,
    daily_calorie_goal INTEGER DEFAULT 2000,
    daily_steps_goal INTEGER DEFAULT 10000,
    daily_water_goal_ml INTEGER DEFAULT 2500,
    avatar_url TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 3. Daily fitness tracking
CREATE TABLE public.daily_fitness_data (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    steps INTEGER DEFAULT 0,
    calories_burned INTEGER DEFAULT 0,
    calories_consumed INTEGER DEFAULT 0,
    water_intake_ml INTEGER DEFAULT 0,
    workout_duration_minutes INTEGER DEFAULT 0,
    sleep_hours DECIMAL(3,1) DEFAULT 0,
    weight_kg DECIMAL(5,2),
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 4. Exercise database
CREATE TABLE public.exercises (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    category public.exercise_category NOT NULL,
    description TEXT,
    instructions TEXT,
    muscle_groups TEXT[],
    equipment_needed TEXT[],
    difficulty_level INTEGER DEFAULT 1 CHECK (difficulty_level BETWEEN 1 AND 5),
    calories_per_minute DECIMAL(4,2),
    image_url TEXT,
    video_url TEXT,
    is_public BOOLEAN DEFAULT true,
    created_by UUID REFERENCES public.user_profiles(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 5. Workout sessions
CREATE TABLE public.workout_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    date DATE NOT NULL,
    start_time TIMESTAMPTZ,
    end_time TIMESTAMPTZ,
    total_duration_minutes INTEGER,
    total_calories_burned INTEGER,
    notes TEXT,
    is_completed BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 6. Workout exercises (junction table)
CREATE TABLE public.workout_exercises (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workout_session_id UUID REFERENCES public.workout_sessions(id) ON DELETE CASCADE,
    exercise_id UUID REFERENCES public.exercises(id) ON DELETE CASCADE,
    sets INTEGER,
    reps INTEGER,
    weight_kg DECIMAL(5,2),
    duration_minutes INTEGER,
    distance_km DECIMAL(6,2),
    calories_burned INTEGER,
    rest_seconds INTEGER,
    notes TEXT,
    order_index INTEGER DEFAULT 0
);

-- 7. Achievements system
CREATE TABLE public.achievements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    icon_name TEXT,
    category TEXT,
    requirement_value INTEGER,
    requirement_unit TEXT,
    points INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 8. User achievements
CREATE TABLE public.user_achievements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    achievement_id UUID REFERENCES public.achievements(id) ON DELETE CASCADE,
    status public.achievement_status DEFAULT 'locked'::public.achievement_status,
    progress_value INTEGER DEFAULT 0,
    earned_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, achievement_id)
);

-- 9. Weekly goals
CREATE TABLE public.weekly_goals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    week_start_date DATE NOT NULL,
    steps_goal INTEGER,
    workouts_goal INTEGER,
    calories_goal INTEGER,
    water_goal_ml INTEGER,
    weight_loss_goal_kg DECIMAL(4,2),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 10. Essential Indexes
CREATE INDEX idx_user_profiles_email ON public.user_profiles(email);
CREATE INDEX idx_daily_fitness_data_user_date ON public.daily_fitness_data(user_id, date);
CREATE INDEX idx_workout_sessions_user_date ON public.workout_sessions(user_id, date);
CREATE INDEX idx_workout_exercises_session ON public.workout_exercises(workout_session_id);
CREATE INDEX idx_user_achievements_user ON public.user_achievements(user_id);
CREATE INDEX idx_weekly_goals_user_week ON public.weekly_goals(user_id, week_start_date);

-- Unique constraint for one fitness record per user per day
CREATE UNIQUE INDEX idx_daily_fitness_unique_user_date ON public.daily_fitness_data(user_id, date);

-- 11. Enable RLS on all tables
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.daily_fitness_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exercises ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.workout_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.workout_exercises ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.weekly_goals ENABLE ROW LEVEL SECURITY;

-- 12. Helper Functions (BEFORE RLS policies)
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
SECURITY DEFINER
LANGUAGE plpgsql
AS $$
BEGIN
  INSERT INTO public.user_profiles (id, email, full_name, role)
  VALUES (
    NEW.id, 
    NEW.email, 
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    COALESCE((NEW.raw_user_meta_data->>'role')::public.user_role, 'free'::public.user_role)
  );
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$;

-- 13. RLS Policies
-- Pattern 1: Core user table
CREATE POLICY "users_manage_own_user_profiles"
ON public.user_profiles
FOR ALL
TO authenticated
USING (id = auth.uid())
WITH CHECK (id = auth.uid());

-- Pattern 2: Simple user ownership
CREATE POLICY "users_manage_own_daily_fitness_data"
ON public.daily_fitness_data
FOR ALL
TO authenticated
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

CREATE POLICY "users_manage_own_workout_sessions"
ON public.workout_sessions
FOR ALL
TO authenticated
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

CREATE POLICY "users_manage_own_user_achievements"
ON public.user_achievements
FOR ALL
TO authenticated
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

CREATE POLICY "users_manage_own_weekly_goals"
ON public.weekly_goals
FOR ALL
TO authenticated
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

-- Pattern 4: Public read, private write for exercises
CREATE POLICY "public_can_read_exercises"
ON public.exercises
FOR SELECT
TO public
USING (is_public = true);

CREATE POLICY "users_manage_own_exercises"
ON public.exercises
FOR ALL
TO authenticated
USING (created_by = auth.uid() OR is_public = true)
WITH CHECK (created_by = auth.uid());

-- Public read for achievements
CREATE POLICY "public_can_read_achievements"
ON public.achievements
FOR SELECT
TO public
USING (is_active = true);

-- Complex policy for workout exercises (through workout session)
CREATE POLICY "users_manage_workout_exercises_via_session"
ON public.workout_exercises
FOR ALL
TO authenticated
USING (
  workout_session_id IN (
    SELECT id FROM public.workout_sessions 
    WHERE user_id = auth.uid()
  )
)
WITH CHECK (
  workout_session_id IN (
    SELECT id FROM public.workout_sessions 
    WHERE user_id = auth.uid()
  )
);

-- 14. Triggers
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

CREATE TRIGGER update_user_profiles_updated_at 
  BEFORE UPDATE ON public.user_profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_daily_fitness_data_updated_at 
  BEFORE UPDATE ON public.daily_fitness_data
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_workout_sessions_updated_at 
  BEFORE UPDATE ON public.workout_sessions
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- 15. Sample achievements data
INSERT INTO public.achievements (name, description, icon_name, category, requirement_value, requirement_unit, points) VALUES
('First Steps', 'Log your first workout', 'Award', 'workout', 1, 'workouts', 10),
('Step Master', 'Walk 10,000 steps in a day', 'Activity', 'steps', 10000, 'steps', 25),
('Hydration Hero', 'Drink 2.5L of water in a day', 'Droplets', 'hydration', 2500, 'ml', 20),
('Calorie Crusher', 'Burn 500 calories in a single workout', 'Flame', 'workout', 500, 'calories', 30),
('Consistency King', 'Log workouts for 7 consecutive days', 'Calendar', 'consistency', 7, 'days', 50),
('Distance Warrior', 'Run or walk 5km in a session', 'MapPin', 'distance', 5, 'km', 40);

-- 16. Sample exercises data
INSERT INTO public.exercises (name, category, description, muscle_groups, equipment_needed, difficulty_level, calories_per_minute) VALUES
('Push-ups', 'strength', 'Classic bodyweight exercise for upper body strength', ARRAY['chest', 'shoulders', 'triceps'], ARRAY['none'], 2, 8.5),
('Running', 'cardio', 'Outdoor or treadmill running for cardiovascular fitness', ARRAY['legs', 'core'], ARRAY['none'], 3, 12.0),
('Squats', 'strength', 'Lower body exercise targeting glutes and quadriceps', ARRAY['glutes', 'quadriceps', 'hamstrings'], ARRAY['none'], 2, 6.5),
('Plank', 'strength', 'Isometric core strengthening exercise', ARRAY['core', 'shoulders'], ARRAY['none'], 2, 4.0),
('Jumping Jacks', 'cardio', 'Full body cardio exercise', ARRAY['full body'], ARRAY['none'], 1, 10.0),
('Yoga Flow', 'flexibility', 'Flowing sequence of yoga poses for flexibility and balance', ARRAY['full body'], ARRAY['yoga mat'], 2, 3.0);

-- 17. Mock Data for Development
DO $$
DECLARE
    user1_id UUID := gen_random_uuid();
    user2_id UUID := gen_random_uuid();
    workout1_id UUID := gen_random_uuid();
    exercise1_id UUID;
    exercise2_id UUID;
BEGIN
    -- Create auth users with complete field structure
    INSERT INTO auth.users (
        id, instance_id, aud, role, email, encrypted_password, email_confirmed_at,
        created_at, updated_at, raw_user_meta_data, raw_app_meta_data,
        is_sso_user, is_anonymous, confirmation_token, confirmation_sent_at,
        recovery_token, recovery_sent_at, email_change_token_new, email_change,
        email_change_sent_at, email_change_token_current, email_change_confirm_status,
        reauthentication_token, reauthentication_sent_at, phone, phone_change,
        phone_change_token, phone_change_sent_at
    ) VALUES
        (user1_id, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
         'john.doe@fittracker.com', crypt('FitTracker123!', gen_salt('bf', 10)), now(), now(), now(),
         '{"full_name": "John Doe"}'::jsonb, '{"provider": "email", "providers": ["email"]}'::jsonb,
         false, false, '', null, '', null, '', '', null, '', 0, '', null, null, '', '', null),
        (user2_id, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
         'jane@example.com', crypt('password123', gen_salt('bf', 10)), now(), now(), now(),
         '{"full_name": "Jane Smith"}'::jsonb, '{"provider": "email", "providers": ["email"]}'::jsonb,
         false, false, '', null, '', null, '', '', null, '', 0, '', null, null, '', '', null);

    -- Get some exercise IDs
    SELECT id INTO exercise1_id FROM public.exercises WHERE name = 'Push-ups' LIMIT 1;
    SELECT id INTO exercise2_id FROM public.exercises WHERE name = 'Running' LIMIT 1;

    -- Insert daily fitness data
    INSERT INTO public.daily_fitness_data (user_id, date, steps, calories_burned, calories_consumed, water_intake_ml, workout_duration_minutes)
    VALUES 
        (user1_id, CURRENT_DATE, 8247, 350, 1850, 1800, 45),
        (user1_id, CURRENT_DATE - INTERVAL '1 day', 9500, 420, 2100, 2200, 60),
        (user2_id, CURRENT_DATE, 6500, 280, 1200, 2000, 30);

    -- Insert workout session
    INSERT INTO public.workout_sessions (id, user_id, name, date, start_time, end_time, total_duration_minutes, total_calories_burned, is_completed)
    VALUES (workout1_id, user1_id, 'Morning Workout', CURRENT_DATE, 
            CURRENT_TIMESTAMP - INTERVAL '2 hours', 
            CURRENT_TIMESTAMP - INTERVAL '1 hour', 60, 350, true);

    -- Insert workout exercises
    INSERT INTO public.workout_exercises (workout_session_id, exercise_id, sets, reps, calories_burned, order_index)
    VALUES 
        (workout1_id, exercise1_id, 3, 15, 120, 1),
        (workout1_id, exercise2_id, 1, 1, 230, 2);

    -- Insert user achievements
    INSERT INTO public.user_achievements (user_id, achievement_id, status, progress_value, earned_at)
    SELECT user1_id, id, 'completed'::public.achievement_status, requirement_value, now()
    FROM public.achievements WHERE name = 'First Steps';

EXCEPTION
    WHEN OTHERS THEN
        RAISE NOTICE 'Mock data insertion error: %', SQLERRM;
END $$;

-- 18. Helpful utility functions
CREATE OR REPLACE FUNCTION public.get_user_daily_summary(user_uuid UUID, target_date DATE)
RETURNS TABLE(
    date DATE,
    steps INTEGER,
    calories_burned INTEGER,
    calories_consumed INTEGER,
    water_intake_ml INTEGER,
    workout_duration_minutes INTEGER,
    workouts_completed BIGINT
)
LANGUAGE sql
SECURITY DEFINER
AS $$
    SELECT 
        dfd.date,
        dfd.steps,
        dfd.calories_burned,
        dfd.calories_consumed,
        dfd.water_intake_ml,
        dfd.workout_duration_minutes,
        COUNT(ws.id) as workouts_completed
    FROM public.daily_fitness_data dfd
    LEFT JOIN public.workout_sessions ws ON ws.user_id = dfd.user_id 
        AND ws.date = dfd.date AND ws.is_completed = true
    WHERE dfd.user_id = user_uuid AND dfd.date = target_date
    GROUP BY dfd.date, dfd.steps, dfd.calories_burned, dfd.calories_consumed, 
             dfd.water_intake_ml, dfd.workout_duration_minutes;
$$;

CREATE OR REPLACE FUNCTION public.update_daily_fitness_from_workout()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    -- Update daily fitness data when workout is completed
    IF NEW.is_completed = true AND (OLD.is_completed IS NULL OR OLD.is_completed = false) THEN
        INSERT INTO public.daily_fitness_data (user_id, date, workout_duration_minutes, calories_burned)
        VALUES (NEW.user_id, NEW.date, NEW.total_duration_minutes, NEW.total_calories_burned)
        ON CONFLICT (user_id, date) DO UPDATE SET
            workout_duration_minutes = COALESCE(daily_fitness_data.workout_duration_minutes, 0) + EXCLUDED.workout_duration_minutes,
            calories_burned = COALESCE(daily_fitness_data.calories_burned, 0) + EXCLUDED.calories_burned,
            updated_at = CURRENT_TIMESTAMP;
    END IF;
    RETURN NEW;
END;
$$;

CREATE TRIGGER on_workout_completed
    AFTER UPDATE ON public.workout_sessions
    FOR EACH ROW EXECUTE FUNCTION public.update_daily_fitness_from_workout();