import * as React from 'react';
import { Post, PostContextType } from '../types';
import * as api from '../services/apiService';
import { toast } from 'sonner';

const PostContext = React.createContext<PostContextType | undefined>(undefined);

export const PostProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [posts, setPosts] = React.useState<Post[]>([]);
  const [isPostsLoading, setIsPostsLoading] = React.useState<boolean>(true);

  const fetchPosts = React.useCallback(async () => {
    setIsPostsLoading(true);
    try {
      const fetchedPosts = await api.getPosts();
      setPosts(fetchedPosts);
    } catch (error) {
      console.error("Failed to fetch posts", error);
      toast.error("Failed to load posts.");
    } finally {
      setIsPostsLoading(false);
    }
  }, []);

  React.useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const getPostById = async (id: string): Promise<Post | undefined> => {
    const cachedPost = posts.find(post => post.id === id);
    if (cachedPost) return cachedPost;
    
    try {
      return await api.getPost(id);
    } catch (error) {
      console.error(`Failed to fetch post ${id}`, error);
      return undefined;
    }
  };

  const addPost = async (postData: Omit<Post, 'id' | 'createdAt' | 'authorName' | 'views'>): Promise<Post> => {
    const newPost = await api.addPost(postData);
    // Fetch all posts again to ensure list is correctly sorted and up-to-date
    await fetchPosts();
    toast.success("Post created successfully!");
    return newPost;
  };

  const updatePost = async (id: string, postData: Partial<Post>): Promise<void> => {
    const updatedPost = await api.updatePost(id, postData);
    setPosts(prevPosts =>
      prevPosts.map(post => (post.id === id ? updatedPost : post))
    );
    toast.success("Post updated successfully!");
  };

  const deletePost = async (id: string): Promise<void> => {
    await api.deletePost(id);
    setPosts(prevPosts => prevPosts.filter(post => post.id !== id));
    toast.success("Post deleted successfully.");
  };

  return (
    <PostContext.Provider value={{ posts, getPostById, addPost, updatePost, deletePost, isPostsLoading, fetchPosts }}>
      {children}
    </PostContext.Provider>
  );
};

export const usePosts = () => {
  const context = React.useContext(PostContext);
  if (context === undefined) {
    throw new Error('usePosts must be used within a PostProvider');
  }
  return context;
};