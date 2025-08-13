import { User, Post, Settings } from '../types';
import appFetch from './fetcher';

const API_BASE = '/api';

async function _fetch(url: string, options: RequestInit = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  const response = await appFetch(`${API_BASE}${url}`, { ...options, headers });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ message: 'An unknown error occurred' }));
    throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
  }

  if (response.status === 204) { // No Content
    return;
  }

  return response.json();
}

// --- Auth ---
export const login = (email: string): Promise<User> => {
  return _fetch('/login', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
};

export const signup = (name: string, email: string): Promise<User> => {
  return _fetch('/signup', {
    method: 'POST',
    body: JSON.stringify({ name, email }),
  });
};

export const updateUser = (userId: string, userData: Partial<User>): Promise<User> => {
    return _fetch(`/users/${userId}`, {
        method: 'PUT',
        body: JSON.stringify(userData),
    });
};

// --- Posts ---
export const getPosts = (): Promise<Post[]> => {
  return _fetch('/posts');
};

export const getPost = (id: string): Promise<Post> => {
    return _fetch(`/posts/${id}`);
};

export const addPost = (postData: Omit<Post, 'id' | 'createdAt' | 'authorName' | 'views'>): Promise<Post> => {
  return _fetch('/posts', {
    method: 'POST',
    body: JSON.stringify(postData),
  });
};

export const updatePost = (id: string, postData: Partial<Post>): Promise<Post> => {
  return _fetch(`/posts/${id}`, {
    method: 'PUT',
    body: JSON.stringify(postData),
  });
};

export const deletePost = (id: string): Promise<void> => {
  return _fetch(`/posts/${id}`, {
    method: 'DELETE',
  });
};

// --- Settings ---
export const getSettings = (): Promise<Settings> => {
    return _fetch('/settings');
};

export const updateSettings = (settingsData: Partial<Settings>): Promise<Settings> => {
    return _fetch('/settings', {
        method: 'PUT',
        body: JSON.stringify(settingsData),
    });
};