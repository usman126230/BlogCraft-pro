import * as React from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { usePosts } from '../../context/PostContext';
import StatCard from '../../components/admin/StatCard';
import { PostIcon, DraftIcon, EyeIcon, WriteIcon, PlusIcon } from '../../components/Icons';
import Spinner from '../../components/Spinner';

const DashboardPage: React.FC = () => {
    const { currentUser } = useAuth();
    const { posts, isPostsLoading } = usePosts();

    const stats = React.useMemo(() => {
        const publishedPosts = posts.filter(p => p.status === 'published');
        const draftPosts = posts.filter(p => p.status === 'draft');
        const totalViews = posts.reduce((acc, post) => acc + post.views, 0);

        return {
            total: posts.length,
            published: publishedPosts.length,
            drafts: draftPosts.length,
            views: totalViews.toLocaleString(),
        };
    }, [posts]);

    if (isPostsLoading) {
        return <Spinner size="lg" />;
    }

    return (
        <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Welcome, {currentUser?.name}!</h1>
            <p className="mt-1 text-slate-600 dark:text-slate-400">Here's a snapshot of your blog's performance.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
                <StatCard icon={<PostIcon />} title="Total Posts" value={stats.total} description="All posts including drafts" />
                <StatCard icon={<WriteIcon />} title="Published" value={stats.published} description="Posts available to the public" />
                <StatCard icon={<DraftIcon />} title="Drafts" value={stats.drafts} description="Posts not yet published" />
                <StatCard icon={<EyeIcon />} title="Total Views" value={stats.views} description="Total views across all posts" />
            </div>

            <div className="mt-10 bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Quick Actions</h2>
                <div className="flex flex-wrap gap-4">
                    <ReactRouterDOM.Link to="/admin/editor" className="inline-flex items-center gap-2 bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                        <PlusIcon />
                        New Post
                    </ReactRouterDOM.Link>
                     <ReactRouterDOM.Link to="/admin/posts" className="inline-flex items-center gap-2 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold py-2 px-4 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors">
                        <PostIcon />
                        Manage Posts
                    </ReactRouterDOM.Link>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
