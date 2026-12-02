export interface ApiNotification {
  id: number;
  user_id: number;
  title: string;
  message: string;
  type: string | null;
  recipe_id?: number | null;
  reference_id?: number | null;
  is_read: boolean | number;
  created_at: string;
}