import { User, Post, Settings } from '../types';

const USERS_KEY = 'blog_users';
const POSTS_KEY = 'blog_posts';
const SETTINGS_KEY = 'blog_settings';

// --- Helper Functions ---
const getLocalStorage = <T,>(key: string, defaultValue: T): T => {
  try {
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error reading from localStorage key “${key}”:`, error);
    return defaultValue;
  }
};

const setLocalStorage = <T,>(key:string, value: T): void => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error setting localStorage key “${key}”:`, error);
  }
};

const INITIAL_USERS: User[] = [
    {
        id: 'user_1',
        name: 'Alex Doe',
        email: 'alex@example.com',
        bio: 'Full-stack developer and AI enthusiast. Turning coffee into code since 2015.',
        avatar: 'https://i.pravatar.cc/150?u=alex@example.com',
        socials: {
            twitter: 'https://twitter.com/alexdoe',
            github: 'https://github.com/alexdoe',
            website: 'https://alexdoe.com'
        }
    }
];

const INITIAL_POSTS: Post[] = [
    {
        id: 'post_1',
        title: 'Getting Started with the Gemini API',
        content: '<p>The world of AI is rapidly evolving, and Google\'s Gemini API stands at the forefront of this change. In this post, we\'ll walk through the essential steps to make your first API call.</p><p>We will cover authentication, setting up your environment, and generating your first piece of text. It\'s simpler than you think!</p>',
        excerpt: 'A beginner-friendly guide to making your first call to the Google Gemini API, covering setup, authentication, and text generation.',
        authorId: 'user_1',
        authorName: 'Alex Doe',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'published',
        featured_image: 'https://images.unsplash.com/photo-1677756119517-756a188d2d94?q=80&w=2070&auto=format&fit=crop',
        category: 'Technology',
        tags: ['AI', 'Gemini', 'API', 'Development'],
        views: 1024
    },
    {
        id: 'post_2',
        title: 'The Art of Prompt Engineering',
        content: '<p>Unlocking the true potential of large language models (LLMs) like Gemini requires more than just asking simple questions. This is where <strong>prompt engineering</strong> comes in.</p><ul><li>Be specific and clear.</li><li>Provide context.</li><li>Ask the model to adopt a persona.</li></ul><p>By mastering these techniques, you can elicit more accurate, creative, and useful responses from the AI.</p>',
        excerpt: 'Discover the key techniques of prompt engineering to unlock the full potential of large language models like Gemini.',
        authorId: 'user_1',
        authorName: 'Alex Doe',
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'published',
        featured_image: 'https://images.unsplash.com/photo-1696204521373-c24933643758?q=80&w=2070&auto=format&fit=crop',
        category: 'AI',
        tags: ['Prompt Engineering', 'LLM', 'Gemini'],
        views: 256
    },
    {
        id: 'post_3',
        title: 'Building a Dynamic UI with React',
        content: '<p>React remains a dominant force in frontend development for a reason. Its component-based architecture and efficient state management make building complex user interfaces a breeze.</p><p>This post is a draft exploring advanced concepts like custom hooks and context API for global state management.</p>',
        excerpt: 'A deep dive into advanced React concepts, including custom hooks and the Context API for robust state management.',
        authorId: 'user_1',
        authorName: 'Alex Doe',
        createdAt: new Date().toISOString(),
        status: 'draft',
        category: 'Web Development',
        tags: ['React', 'Frontend', 'JavaScript'],
        views: 0
    },
];

const INITIAL_SETTINGS: Settings = {
    siteTitle: 'BlogCraft Pro',
    siteDescription: 'A modern, AI-powered blog platform exploring technology, design, and creativity.',
    logoUrl: '',
    theme: 'system'
};

// --- Initialization ---
const init = () => {
    if (!localStorage.getItem(USERS_KEY)) {
        setLocalStorage(USERS_KEY, INITIAL_USERS);
    }
    if (!localStorage.getItem(POSTS_KEY)) {
        setLocalStorage(POSTS_KEY, INITIAL_POSTS);
    }
    if (!localStorage.getItem(SETTINGS_KEY)) {
        setLocalStorage(SETTINGS_KEY, INITIAL_SETTINGS);
    }
}
init();

// --- DB Functions ---
export const getUsers = (): User[] => getLocalStorage<User[]>(USERS_KEY, []);
export const saveUsers = (users: User[]): void => setLocalStorage(USERS_KEY, users);

export const getPosts = (): Post[] => getLocalStorage<Post[]>(POSTS_KEY, []);
export const savePosts = (posts: Post[]): void => setLocalStorage(POSTS_KEY, posts);

export const getSettings = (): Settings => getLocalStorage<Settings>(SETTINGS_KEY, INITIAL_SETTINGS);
export const saveSettings = (settings: Settings): void => setLocalStorage(SETTINGS_KEY, settings);