export interface DailyUsage {
  used: number;
  limit: number | null;
  remaining: number | null;
  resets_at: string;
}

export interface UserPreferences {
  assistance_enabled: boolean;
}

export interface CurrentUser {
  word_cards_announcement_dismissed?: boolean;
  can_debug_models?: boolean;
  assistance_enabled?: boolean;
  id: string;
  email: string;
  display_name: string | null;
  avatar_url: string | null;
  role: "user" | "admin";
  access_tier: "free" | "premium";
  registered_at: string;
  last_active_at: string;
  daily_usage: DailyUsage;
}

export interface AdminUser {
  id: string;
  email: string;
  display_name: string | null;
  role: "user" | "admin";
  access_tier: "free" | "premium";
  registered_at: string;
  last_active_at: string;
  phrases_today: number;
  daily_limit: number | null;
}
