import { User, Post, Settings } from '../types';
import * as db from './db';

interface ApiResponse {
    status: number;
    body: any;
}

export const handleApiRequest = async (method: string, url: string, body: any): Promise<ApiResponse> => {
    const path = url.replace('/api', '');
    
    // AUTH ROUTES
    if (path === '/login' && method === 'POST') {
        const users = db.getUsers();
        const user = users.find(u => u.email === body.email);
        if (user) {
            return { status: 200, body: user };
        }
        return { status: 404, body: { message: 'User not found' } };
    }

    if (path === '/signup' && method === 'POST') {
        let users = db.getUsers();
        if (users.some(u => u.email === body.email)) {
            return { status: 409, body: { message: 'User with this email already exists.' } };
        }
        const newUser: User = {
            id: `user_${Date.now()}`,
            name: body.name,
            email: body.email,
            bio: `I'm new here!`,
            avatar: `https://i.pravatar.cc/150?u=${body.email}`,
            socials: { twitter: '', github: '', website: '' }
        };
        users.push(newUser);
        db.saveUsers(users);
        return { status: 201, body: newUser };
    }

    // USER ROUTES
    const userMatch = path.match(/^\/users\/(.+)$/);
    if (userMatch && method === 'PUT') {
        const userId = userMatch[1];
        let users = db.getUsers();
        const userIndex = users.findIndex(u => u.id === userId);
        if (userIndex === -1) {
            return { status: 404, body: { message: 'User not found' } };
        }
        users[userIndex] = { ...users[userIndex], ...body };
        db.saveUsers(users);
        return { status: 200, body: users[userIndex] };
    }

    // SETTINGS ROUTES
    if (path === '/settings') {
        if (method === 'GET') {
            const settings = db.getSettings();
            return { status: 200, body: settings };
        }
        if (method === 'PUT') {
            const currentSettings = db.getSettings();
            const newSettings = { ...currentSettings, ...body };
            db.saveSettings(newSettings);
            return { status: 200, body: newSettings };
        }
    }

    // POST ROUTES
    const postMatch = path.match(/^\/posts\/(.+)$/);
    if (postMatch) {
        const postId = postMatch[1];
        let posts = db.getPosts();

        if (method === 'GET') {
            const post = posts.find(p => p.id === postId);
            if(post) {
                // Increment view count
                post.views++;
                db.savePosts(posts);
            }
            return post 
                ? { status: 200, body: post }
                : { status: 404, body: { message: 'Post not found' } };
        }

        if (method === 'PUT') {
            const postIndex = posts.findIndex(p => p.id === postId);
            if (postIndex === -1) {
                return { status: 404, body: { message: 'Post not found' } };
            }
            posts[postIndex] = { ...posts[postIndex], ...body };
            db.savePosts(posts);
            return { status: 200, body: posts[postIndex] };
        }
        
        if (method === 'DELETE') {
            const newPosts = posts.filter(p => p.id !== postId);
            db.savePosts(newPosts);
            return { status: 204, body: {} };
        }
    }

    if (path === '/posts' && method === 'GET') {
        const posts = db.getPosts();
        const sortedPosts = posts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        return { status: 200, body: sortedPosts };
    }

    if (path === '/posts' && method === 'POST') {
        const users = db.getUsers();
        const author = users.find(u => u.id === body.authorId);
        if (!author) {
            return { status: 400, body: { message: "Author not found" } };
        }
        const newPost: Post = {
            ...body,
            id: `post_${Date.now()}`,
            createdAt: new Date().toISOString(),
            authorName: author.name,
            views: 0,
        };
        const posts = db.getPosts();
        posts.push(newPost);
        db.savePosts(posts);
        return { status: 201, body: newPost };
    }


    return { status: 404, body: { message: `API route not found: ${method} ${path}` } };
};