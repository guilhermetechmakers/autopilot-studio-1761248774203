import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

export interface User {
  id: string;
  email: string;
  full_name: string;
  company: string;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

export interface SignInInput {
  email: string;
  password: string;
  remember?: boolean;
}

export interface SignUpInput {
  name: string;
  email: string;
  password: string;
  company: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

// Mock user data
const mockUser: User = {
  id: '1',
  email: 'john@example.com',
  full_name: 'John Doe',
  company: 'TechFlow Agency',
  avatar_url: '/avatars/01.png',
  created_at: '2024-01-01T00:00:00Z',
  updated_at: '2024-01-15T00:00:00Z'
};

// Query keys
export const authKeys = {
  user: ['auth', 'user'] as const,
};

// Get current user
export const useCurrentUser = () => {
  return useQuery({
    queryKey: authKeys.user,
    queryFn: async () => {
      const token = localStorage.getItem('auth_token');
      if (!token) throw new Error('No auth token');
      
      await new Promise(resolve => setTimeout(resolve, 500));
      return mockUser;
    },
    retry: false,
    staleTime: 1000 * 60 * 10, // 10 minutes
    enabled: !!localStorage.getItem('auth_token'),
  });
};

// Sign in mutation
export const useSignIn = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (credentials: SignInInput) => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock authentication
      if (credentials.email === 'john@example.com' && credentials.password === 'password') {
        const token = 'mock-jwt-token-' + Date.now();
        localStorage.setItem('auth_token', token);
        
        return {
          user: mockUser,
          token
        };
      } else {
        throw new Error('Invalid credentials');
      }
    },
    onSuccess: (data) => {
      queryClient.setQueryData(authKeys.user, data.user);
      toast.success('Signed in successfully!');
    },
    onError: (error: any) => {
      toast.error(`Sign in failed: ${error.message}`);
    },
  });
};

// Sign up mutation
export const useSignUp = () => {
  return useMutation({
    mutationFn: async (credentials: SignUpInput) => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock registration
      const token = 'mock-jwt-token-' + Date.now();
      localStorage.setItem('auth_token', token);
      
      const newUser: User = {
        id: Date.now().toString(),
        email: credentials.email,
        full_name: credentials.name,
        company: credentials.company,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      
      return {
        user: newUser,
        token
      };
    },
    onSuccess: () => {
      toast.success('Account created successfully!');
    },
    onError: (error: any) => {
      toast.error(`Sign up failed: ${error.message}`);
    },
  });
};

// Sign out mutation
export const useSignOut = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 500));
      localStorage.removeItem('auth_token');
    },
    onSuccess: () => {
      queryClient.clear();
      toast.success('Signed out successfully!');
    },
    onError: (error: any) => {
      toast.error(`Sign out failed: ${error.message}`);
    },
  });
};