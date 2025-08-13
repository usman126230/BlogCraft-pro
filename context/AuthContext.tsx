import * as React from 'react';
import { User, AuthContextType } from '../types';
import * as api from '../services/apiService';
import { toast } from 'sonner';

const AuthContext = React.createContext<AuthContextType | undefined>(undefined);

const CURRENT_USER_KEY = 'blog_current_user_email';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = React.useState<User | null>(null);
  const [isAuthLoading, setIsAuthLoading] = React.useState<boolean>(true);

  React.useEffect(() => {
    const checkLoggedInUser = async () => {
      setIsAuthLoading(true);
      const userEmail = localStorage.getItem(CURRENT_USER_KEY);
      if (userEmail) {
        try {
          const user = await api.login(userEmail);
          setCurrentUser(user);
        } catch (error) {
          console.error("Failed to login stored user", error);
          localStorage.removeItem(CURRENT_USER_KEY);
        }
      }
      setIsAuthLoading(false);
    };
    checkLoggedInUser();
  }, []);

  const login = React.useCallback(async (email: string) => {
    setIsAuthLoading(true);
    try {
      const user = await api.login(email);
      setCurrentUser(user);
      localStorage.setItem(CURRENT_USER_KEY, user.email);
      toast.success(`Welcome back, ${user.name}!`);
    } finally {
      setIsAuthLoading(false);
    }
  }, []);

  const signup = React.useCallback(async (name: string, email: string) => {
    setIsAuthLoading(true);
    try {
      const newUser = await api.signup(name, email);
      setCurrentUser(newUser);
      localStorage.setItem(CURRENT_USER_KEY, newUser.email);
      toast.success(`Welcome, ${newUser.name}! Your account is created.`);
    } finally {
      setIsAuthLoading(false);
    }
  }, []);

  const logout = React.useCallback(() => {
    setCurrentUser(null);
    localStorage.removeItem(CURRENT_USER_KEY);
    toast.info("You have been logged out.");
  }, []);

  const updateUser = React.useCallback(async (userData: Partial<User>) => {
    if (!currentUser) return;
    setIsAuthLoading(true);
    try {
      // Ensure socials object is merged correctly
      const payload = {
        ...userData,
        socials: {
          ...currentUser.socials,
          ...userData.socials,
        },
      };
      const updatedUser = await api.updateUser(currentUser.id, payload);
      setCurrentUser(updatedUser);
      toast.success("Profile updated successfully!");
    } catch(error) {
      toast.error("Failed to update profile.");
      console.error(error);
    } finally {
      setIsAuthLoading(false);
    }
  }, [currentUser]);

  return (
    <AuthContext.Provider value={{ currentUser, login, logout, signup, updateUser, isAuthLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = React.useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};