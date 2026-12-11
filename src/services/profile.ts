import { unwrap } from '@/lib/errors';
import { supabase } from '@/lib/supabase';
import type { Goal, Preferences, Profile } from '@/types/db';

export const profileService = {
  async getProfile(userId: string): Promise<Profile> {
    return unwrap(await supabase.from('profiles').select('id, full_name, avatar_url, avatar_path, avatar_updated_at, onboarding_completed_at').eq('id', userId).single());
  },
  async updateProfile(userId: string, patch: Partial<Pick<Profile, 'full_name' | 'onboarding_completed_at'>>): Promise<Profile> {
    return unwrap(await supabase.from('profiles').update(patch).eq('id', userId).select('id, full_name, avatar_url, avatar_path, avatar_updated_at, onboarding_completed_at').single());
  },
  async getPreferences(userId: string): Promise<Preferences> {
    return unwrap(await supabase.from('user_preferences').select('user_id, theme, text_size, language, daily_available_minutes, preferred_study_days, notifications_enabled, reminder_minutes, priorities_json').eq('user_id', userId).single());
  },
  async updatePreferences(userId: string, patch: Partial<Omit<Preferences, 'user_id' | 'language'>>): Promise<Preferences> {
    return unwrap(await supabase.from('user_preferences').update(patch).eq('user_id', userId).select('user_id, theme, text_size, language, daily_available_minutes, preferred_study_days, notifications_enabled, reminder_minutes, priorities_json').single());
  },
  async listGoals(): Promise<Goal[]> {
    return unwrap(await supabase.from('user_goals').select('id, title, description, category, target_date, status, created_at').order('created_at', { ascending: false })) ?? [];
  },
  async addGoal(userId: string, g: { title: string; description?: string; category?: string; target_date?: string | null }): Promise<Goal> {
    return unwrap(await supabase.from('user_goals').insert({ user_id: userId, ...g }).select('id, title, description, category, target_date, status, created_at').single());
  },
  async updateGoalStatus(id: string, status: Goal['status']): Promise<void> {
    unwrap(await supabase.from('user_goals').update({ status }).eq('id', id));
  },
  async deleteGoal(id: string): Promise<void> {
    unwrap(await supabase.from('user_goals').delete().eq('id', id));
  },
  async deleteAccount(): Promise<void> {
    unwrap(await supabase.rpc('delete_my_account'));
  },
};
