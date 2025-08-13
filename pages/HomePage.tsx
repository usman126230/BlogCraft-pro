import * as React from 'react';
import { usePosts } from '../context/PostContext';
import { useSettings } from '../context/SettingsContext';
import PostCard from '../components/PostCard';
import Spinner from '../components/Spinner';
import * as ReactRouterDOM from 'react-router-dom';

const HomePage: React.FC = () => {
  const { posts, isPostsLoading } = usePosts();
  const { settings } = useSettings();

  const publishedPosts = posts.filter(p => p.status === 'published');
  const featuredPost = publishedPosts.length > 0 ? publishedPosts[0] : null;
  const recentPosts = publishedPosts.slice(1);

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="text-center py-12 md:py-20 bg-slate-100 dark:bg-slate-800/50 rounded-xl">
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 dark:text-white font-serif tracking-tight">
          {settings?.siteTitle || 'Welcome to BlogCraft Pro'}
        </h1>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
          {settings?.siteDescription || 'Exploring ideas, technology, and creativity with the power of AI.'}
        </p>
      </div>

      {isPostsLoading ? (
        <Spinner size="lg" className="mt-16" />
      ) : publishedPosts.length > 0 ? (
        <div className="space-y-16">
          {/* Featured Post */}
          {featuredPost && (
            <section>
              <h2 className="text-3xl font-bold font-serif mb-6 text-center">Featured Post</h2>
              <ReactRouterDOM.Link to={`/post/${featuredPost.id}`} className="block group">
                <article className="grid md:grid-cols-2 gap-8 items-center bg-white dark:bg-slate-800 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 p-6">
                  <img 
                    src={featuredPost.featured_image || 'https://placehold.co/600x400/e2e8f0/475569?text=Featured'} 
                    alt={featuredPost.title} 
                    className="rounded-lg object-cover w-full h-full aspect-video"
                  />
                  <div className="flex flex-col">
                    <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase">{featuredPost.category}</p>
                    <h3 className="text-3xl font-bold font-serif text-slate-900 dark:text-white my-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {featuredPost.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 mb-4">{featuredPost.excerpt}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      By {featuredPost.authorName} on {new Date(featuredPost.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </article>
              </ReactRouterDOM.Link>
            </section>
          )}

          {/* Recent Posts */}
          {recentPosts.length > 0 && (
            <section>
              <h2 className="text-3xl font-bold font-serif mb-6 text-center">Recent Posts</h2>
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {recentPosts.map(post => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            </section>
          )}
        </div>
      ) : (
        <div className="text-center py-16 px-4 bg-white dark:bg-slate-800 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">No Posts Yet</h2>
          <p className="mt-2 text-slate-500 dark:text-slate-400">Content is coming soon. Stay tuned!</p>
        </div>
      )}
    </div>
  );
};

export default HomePage;