export interface User {
  id: number;
  username: string;
  level: number;
  avatar_url: string;
  is_online: boolean;
  partner?: {
    id: number;
    username: string;
    level: number;
    avatar_url: string;
    is_online: boolean;
  }
}

export interface UserResources {
  currency: number;
  dice_count: number;
}
