// Mock authentication service for frontend development
import { User } from '../store/slices/authSlice';

// Demo users for testing different roles
export const DEMO_USERS = {
  freelancer: {
    id: 'freelancer-demo-id',
    email: 'freelancer@demo.com',
    username: 'freelancer_demo',
    firstName: 'John',
    lastName: 'Developer',
    role: 'FREELANCER' as const,
    avatar: null,
    bio: 'Full-stack developer with 5 years of experience. Passionate about React, Node.js, and modern web technologies.',
    skills: ['React', 'Node.js', 'TypeScript', 'MongoDB', 'Express'],
    hourlyRate: 45,
    location: 'New York, USA',
    averageRating: 4.8,
    totalReviews: 23,
    isVerified: true,
    createdAt: '2024-01-15T08:00:00Z'
  },
  client: {
    id: 'client-demo-id',
    email: 'client@demo.com',
    username: 'client_demo',
    firstName: 'Sarah',
    lastName: 'Manager',
    role: 'CLIENT' as const,
    avatar: null,
    bio: null,
    skills: [],
    hourlyRate: null,
    location: 'San Francisco, USA',
    averageRating: 4.9,
    totalReviews: 15,
    isVerified: true,
    companyName: 'TechCorp Solutions',
    companySize: '51-200',
    createdAt: '2024-02-10T10:30:00Z'
  },
  admin: {
    id: 'admin-demo-id',
    email: 'admin@demo.com',
    username: 'admin_demo',
    firstName: 'Michael',
    lastName: 'Administrator',
    role: 'ADMIN' as const,
    avatar: null,
    bio: 'System administrator with extensive experience in platform management.',
    skills: ['System Administration', 'User Management', 'Analytics'],
    hourlyRate: null,
    location: 'Remote',
    averageRating: 5.0,
    totalReviews: 8,
    isVerified: true,
    createdAt: '2024-01-01T00:00:00Z'
  }
};

// Demo credentials - these will be displayed to users
export const DEMO_CREDENTIALS = {
  freelancer: {
    email: 'freelancer@demo.com',
    password: 'password123'
  },
  client: {
    email: 'client@demo.com',
    password: 'password123'
  },
  admin: {
    email: 'admin@demo.com',
    password: 'password123'
  }
};

// Mock API delay to simulate network requests
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock authentication functions
export const mockAuthService = {
  async login(email: string, password: string) {
    await delay(1000); // Simulate API call delay
    
    // Find matching demo user
    let user = null;
    for (const [role, userData] of Object.entries(DEMO_USERS)) {
      if (userData.email === email) {
        const credentials = DEMO_CREDENTIALS[role as keyof typeof DEMO_CREDENTIALS];
        if (credentials.password === password) {
          user = userData;
          break;
        }
      }
    }
    
    if (!user) {
      throw new Error('Invalid email or password');
    }
    
    // Generate mock tokens
    const accessToken = `mock-access-token-${user.id}-${Date.now()}`;
    const refreshToken = `mock-refresh-token-${user.id}-${Date.now()}`;
    
    return {
      data: {
        user,
        accessToken,
        refreshToken
      }
    };
  },

  async register(userData: any) {
    await delay(1500); // Simulate API call delay
    
    // Check if email already exists in demo users
    const existingUser = Object.values(DEMO_USERS).find(user => user.email === userData.email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }
    
    // Create new user based on role
    const newUser: User = {
      id: `${userData.role.toLowerCase()}-${Date.now()}`,
      email: userData.email,
      username: userData.username,
      firstName: userData.firstName,
      lastName: userData.lastName,
      role: userData.role,
      avatar: null,
      bio: userData.bio || null,
      skills: userData.skills || [],
      hourlyRate: userData.hourlyRate || null,
      location: null,
      averageRating: 0,
      totalReviews: 0,
      isVerified: false,
      companyName: userData.companyName || undefined,
      companySize: userData.companySize || undefined,
      createdAt: new Date().toISOString()
    };
    
    // Generate mock tokens
    const accessToken = `mock-access-token-${newUser.id}-${Date.now()}`;
    const refreshToken = `mock-refresh-token-${newUser.id}-${Date.now()}`;
    
    return {
      data: {
        user: newUser,
        accessToken,
        refreshToken
      }
    };
  },

  async getCurrentUser(token: string) {
    await delay(500); // Simulate API call delay
    
    // Extract user ID from mock token
    const tokenParts = token.split('-');
    if (tokenParts.length < 4 || tokenParts[0] !== 'mock') {
      throw new Error('Invalid token');
    }
    
    const userId = tokenParts.slice(3, -1).join('-');
    
    // Find user by ID in demo users
    let user = null;
    for (const userData of Object.values(DEMO_USERS)) {
      if (userData.id === userId) {
        user = userData;
        break;
      }
    }
    
    if (!user) {
      throw new Error('User not found');
    }
    
    return { data: user };
  },

  async refreshToken(refreshToken: string) {
    await delay(300); // Simulate API call delay
    
    // Extract user ID from mock refresh token
    const tokenParts = refreshToken.split('-');
    if (tokenParts.length < 5 || tokenParts[0] !== 'mock') {
      throw new Error('Invalid refresh token');
    }
    
    const userId = tokenParts.slice(4, -1).join('-');
    
    // Generate new access token
    const newAccessToken = `mock-access-token-${userId}-${Date.now()}`;
    
    return {
      accessToken: newAccessToken
    };
  }
};
