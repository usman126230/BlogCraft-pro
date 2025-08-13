export interface User {
  id: string;
  name: string;
  email: string;
  bio: string;
  avatar: string; // URL to avatar image
  socials: {
    twitter?: string;
    github?: string;
    website?: string;
  };
}

export interface Post {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  authorId: string;
  authorName: string;
  createdAt: string;
  status: 'draft' | 'published';
  featured_image?: string; // base64 encoded image
  category: string;
  tags: string[];
  views: number;
}

export interface Settings {
  siteTitle: string;
  siteDescription: string;
  logoUrl: string;
  theme: 'light' | 'dark' | 'system';
}

export interface AuthContextType {
  currentUser: User | null;
  login: (email: string) => Promise<void>;
  logout: () => void;
  signup: (name: string, email: string) => Promise<void>;
  updateUser: (userData: Partial<User>) => Promise<void>;
  isAuthLoading: boolean;
}

export interface PostContextType {
  posts: Post[];
  getPostById: (id: string) => Promise<Post | undefined>;
  addPost: (post: Omit<Post, 'id' | 'createdAt' | 'authorName' | 'views'>) => Promise<Post>;
  updatePost: (id: string, postData: Partial<Post>) => Promise<void>;
  deletePost: (id: string) => Promise<void>;
  isPostsLoading: boolean;
  fetchPosts: () => Promise<void>;
}

export interface SettingsContextType {
    settings: Settings | null;
    updateSettings: (newSettings: Partial<Settings>) => Promise<void>;
    isSettingsLoading: boolean;
}