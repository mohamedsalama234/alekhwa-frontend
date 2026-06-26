export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  isSuccess: boolean;
  message: string;
  token: string;
  expiresAt: string;
  email?: string;
  fullName?: string;
  roles?: string[];
}
