import { supabase } from '../lib/supabase';

export class FitnessService {
  // Daily Fitness Data
  static async getDailyFitnessData(date = new Date()?.toISOString()?.split('T')?.[0]) {
    try {
      const { data: { user } } = await supabase?.auth?.getUser();
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase?.from('daily_fitness_data')?.select('*')?.eq('user_id', user?.id)?.eq('date', date)?.single();

      if (error && error?.code !== 'PGRST116') throw error;

      return {
        data: data || {
          user_id: user?.id,
          date,
          steps: 0,
          calories_burned: 0,
          calories_consumed: 0,
          water_intake_ml: 0,
          workout_duration_minutes: 0
        },
        error: null
      };
    } catch (error) {
      console.error('Error fetching daily fitness data:', error);
      return { data: null, error };
    }
  }

  static async updateDailyFitnessData(date, updates) {
    try {
      const { data: { user } } = await supabase?.auth?.getUser();
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase?.from('daily_fitness_data')?.upsert({
          user_id: user?.id,
          date,
          ...updates,
          updated_at: new Date()?.toISOString()
        })?.select()?.single();

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      console.error('Error updating daily fitness data:', error);
      return { data: null, error };
    }
  }

  static async getWeeklyStepsData(startDate) {
    try {
      const { data: { user } } = await supabase?.auth?.getUser();
      if (!user) throw new Error('User not authenticated');

      const endDate = new Date(startDate);
      endDate?.setDate(endDate?.getDate() + 6);

      const { data, error } = await supabase?.from('daily_fitness_data')?.select('date, steps')?.eq('user_id', user?.id)?.gte('date', startDate)?.lte('date', endDate?.toISOString()?.split('T')?.[0])?.order('date');

      if (error) throw error;

      // Fill in missing days with 0 steps
      const weeklyData = [];
      const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      
      for (let i = 0; i < 7; i++) {
        const currentDate = new Date(startDate);
        currentDate?.setDate(currentDate?.getDate() + i);
        const dateStr = currentDate?.toISOString()?.split('T')?.[0];
        
        const existingData = data?.find(d => d?.date === dateStr);
        weeklyData?.push({
          day: daysOfWeek?.[currentDate?.getDay()],
          date: dateStr,
          steps: existingData?.steps || 0
        });
      }

      return { data: weeklyData, error: null };
    } catch (error) {
      console.error('Error fetching weekly steps data:', error);
      return { data: null, error };
    }
  }

  // User Profile
  static async getUserProfile() {
    try {
      const { data: { user } } = await supabase?.auth?.getUser();
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase?.from('user_profiles')?.select('*')?.eq('id', user?.id)?.single();

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      console.error('Error fetching user profile:', error);
      return { data: null, error };
    }
  }

  static async updateUserProfile(updates) {
    try {
      const { data: { user } } = await supabase?.auth?.getUser();
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase?.from('user_profiles')?.update({
          ...updates,
          updated_at: new Date()?.toISOString()
        })?.eq('id', user?.id)?.select()?.single();

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      console.error('Error updating user profile:', error);
      return { data: null, error };
    }
  }

  // Exercises
  static async getExercises(category = null) {
    try {
      let query = supabase?.from('exercises')?.select('*')?.eq('is_public', true)?.order('name');

      if (category) {
        query = query?.eq('category', category);
      }

      const { data, error } = await query;

      if (error) throw error;
      return { data: data || [], error: null };
    } catch (error) {
      console.error('Error fetching exercises:', error);
      return { data: [], error };
    }
  }

  // Workout Sessions
  static async getWorkoutSessions(startDate, endDate) {
    try {
      const { data: { user } } = await supabase?.auth?.getUser();
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase?.from('workout_sessions')?.select(`
          *,
          workout_exercises (
            *,
            exercise:exercises (
              name,
              category,
              muscle_groups,
              calories_per_minute
            )
          )
        `)?.eq('user_id', user?.id)?.gte('date', startDate)?.lte('date', endDate)?.order('date', { ascending: false });

      if (error) throw error;
      return { data: data || [], error: null };
    } catch (error) {
      console.error('Error fetching workout sessions:', error);
      return { data: [], error };
    }
  }

  static async createWorkoutSession(workoutData) {
    try {
      const { data: { user } } = await supabase?.auth?.getUser();
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase?.from('workout_sessions')?.insert({
          user_id: user?.id,
          ...workoutData,
          created_at: new Date()?.toISOString()
        })?.select()?.single();

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      console.error('Error creating workout session:', error);
      return { data: null, error };
    }
  }

  static async updateWorkoutSession(sessionId, updates) {
    try {
      const { data: { user } } = await supabase?.auth?.getUser();
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase?.from('workout_sessions')?.update({
          ...updates,
          updated_at: new Date()?.toISOString()
        })?.eq('id', sessionId)?.eq('user_id', user?.id)?.select()?.single();

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      console.error('Error updating workout session:', error);
      return { data: null, error };
    }
  }

  static async addExerciseToWorkout(sessionId, exerciseData) {
    try {
      const { data, error } = await supabase?.from('workout_exercises')?.insert({
          workout_session_id: sessionId,
          ...exerciseData
        })?.select()?.single();

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      console.error('Error adding exercise to workout:', error);
      return { data: null, error };
    }
  }

  // Achievements
  static async getUserAchievements() {
    try {
      const { data: { user } } = await supabase?.auth?.getUser();
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase?.from('user_achievements')?.select(`
          *,
          achievement:achievements (
            name,
            description,
            icon_name,
            category,
            requirement_value,
            requirement_unit,
            points
          )
        `)?.eq('user_id', user?.id)?.order('earned_at', { ascending: false, nullsLast: true });

      if (error) throw error;
      return { data: data || [], error: null };
    } catch (error) {
      console.error('Error fetching user achievements:', error);
      return { data: [], error };
    }
  }

  static async updateAchievementProgress(achievementId, progressValue, isCompleted = false) {
    try {
      const { data: { user } } = await supabase?.auth?.getUser();
      if (!user) throw new Error('User not authenticated');

      const updateData = {
        progress_value: progressValue,
        status: isCompleted ? 'completed' : 'in_progress',
        ...(isCompleted && { earned_at: new Date()?.toISOString() })
      };

      const { data, error } = await supabase?.from('user_achievements')?.upsert({
          user_id: user?.id,
          achievement_id: achievementId,
          ...updateData
        })?.select()?.single();

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      console.error('Error updating achievement progress:', error);
      return { data: null, error };
    }
  }

  // Real-time subscriptions
  static subscribeToFitnessData(userId, callback) {
    const channel = supabase?.channel('fitness_data')?.on(
        'postgres_changes',
        { 
          event: '*', 
          schema: 'public', 
          table: 'daily_fitness_data',
          filter: `user_id=eq.${userId}`
        },
        callback
      )?.subscribe();

    return () => {
      supabase?.removeChannel(channel);
    };
  }

  static subscribeToWorkouts(userId, callback) {
    const channel = supabase?.channel('workouts')?.on(
        'postgres_changes',
        { 
          event: '*', 
          schema: 'public', 
          table: 'workout_sessions',
          filter: `user_id=eq.${userId}`
        },
        callback
      )?.subscribe();

    return () => {
      supabase?.removeChannel(channel);
    };
  }

  // Utility functions
  static async getDashboardSummary() {
    try {
      const { data: { user } } = await supabase?.auth?.getUser();
      if (!user) throw new Error('User not authenticated');

      const today = new Date()?.toISOString()?.split('T')?.[0];
      
      // Get today's fitness data
      const { data: todayData } = await this.getDailyFitnessData(today);
      
      // Get user profile for goals
      const { data: profile } = await this.getUserProfile();
      
      // Get completed workouts count for today
      const { data: workouts } = await supabase?.from('workout_sessions')?.select('id')?.eq('user_id', user?.id)?.eq('date', today)?.eq('is_completed', true);

      return {
        data: {
          steps: {
            current: todayData?.steps || 0,
            goal: profile?.daily_steps_goal || 10000
          },
          calories: {
            current: todayData?.calories_burned || 0,
            goal: profile?.daily_calorie_goal || 2000
          },
          water: {
            current: todayData?.water_intake_ml || 0,
            goal: profile?.daily_water_goal_ml || 2500
          },
          workouts: {
            current: todayData?.workout_duration_minutes || 0,
            goal: 60,
            completed: workouts?.length || 0
          }
        },
        error: null
      };
    } catch (error) {
      console.error('Error fetching dashboard summary:', error);
      return { data: null, error };
    }
  }
}

export default FitnessService;