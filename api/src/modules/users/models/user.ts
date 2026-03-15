export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  avatar: string | null;
  bio: string | null;
  created_at: string;
  updated_at: string;
}

export type UserResponse = Omit<User, "password">;

export interface CreateUserDto {
  name: string;
  email: string;
  password: string;
  avatar?: string;
  bio?: string;
}

export interface UpdateUserDto {
  name?: string;
  email?: string;
  password?: string;
  avatar?: string | null;
  bio?: string | null;
}

export function to_user_response(user: User): UserResponse {
  const { id, name, email, avatar, bio, created_at, updated_at } = user;
  return { id, name, email, avatar, bio, created_at, updated_at };
}
