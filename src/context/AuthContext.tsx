import React, { createContext, useContext, useState, useEffect } from 'react';

export interface UserProfile {
  id: string;
  username: string;
  email: string;
  avatarUrl?: string;
  joinedDate: string;
  isVerified: boolean;
  specialty?: string;
  title: string;
}

interface AuthContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password?: string) => Promise<{ success: boolean; error?: string }>;
  signup: (username: string, email: string, password?: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  verifyEmail: (code: string) => Promise<{ success: boolean; error?: string }>;
  updateProfile: (updates: Partial<UserProfile>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Default demo guest profile if freshly created
const DEFAULT_USER: UserProfile = {
  id: 'usr_84920',
  username: 'ShadowByte',
  email: 'shadowbyte@cybershield.dev',
  joinedDate: 'August 2026',
  isVerified: true,
  specialty: 'Defensive Triage & Threat Intelligence',
  title: 'CyberShield Vanguard'
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const stored = localStorage.getItem('cybershield_auth_user');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {}
    // Default logged in with a demo learner profile so user can immediately experience the gamified features
    return DEFAULT_USER;
  });

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) {
      try {
        localStorage.setItem('cybershield_auth_user', JSON.stringify(user));
      } catch (e) {}
    } else {
      try {
        localStorage.removeItem('cybershield_auth_user');
      } catch (e) {}
    }
  }, [user]);

  const login = async (email: string, _password?: string) => {
    setIsLoading(true);
    // Simulate frontend authentication resolution (ready for backend API hookup)
    await new Promise(res => setTimeout(res, 600));
    const username = email.split('@')[0] || 'CyberDefender';
    const loggedUser: UserProfile = {
      id: `usr_${Math.floor(10000 + Math.random() * 90000)}`,
      username: username.charAt(0).toUpperCase() + username.slice(1),
      email,
      joinedDate: 'August 2026',
      isVerified: true,
      specialty: 'Defensive Engineering',
      title: 'Active Cyber Defender'
    };
    setUser(loggedUser);
    setIsLoading(false);
    return { success: true };
  };

  const signup = async (username: string, email: string, _password?: string) => {
    setIsLoading(true);
    await new Promise(res => setTimeout(res, 600));
    const newUser: UserProfile = {
      id: `usr_${Math.floor(10000 + Math.random() * 90000)}`,
      username: username.trim(),
      email: email.trim(),
      joinedDate: 'August 2026',
      isVerified: false,
      specialty: 'Digital Security Student',
      title: 'Novice Defender'
    };
    setUser(newUser);
    setIsLoading(false);
    return { success: true };
  };

  const verifyEmail = async (code: string) => {
    setIsLoading(true);
    await new Promise(res => setTimeout(res, 500));
    if (code.trim().length >= 4) {
      if (user) {
        setUser({ ...user, isVerified: true });
      }
      setIsLoading(false);
      return { success: true };
    }
    setIsLoading(false);
    return { success: false, error: 'Invalid 4-digit verification code. Please enter 1234 or your verification digits.' };
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    if (!user) return;
    setUser({ ...user, ...updates });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        signup,
        logout,
        verifyEmail,
        updateProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
