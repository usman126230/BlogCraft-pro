import * as React from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { usePosts } from '../../context/PostContext';
import { Post } from '../../types';
import Spinner from '../../components/Spinner';
import { PlusIcon, EditIcon, TrashIcon } from '../../components/Icons';
import { toast } from 'sonner';

type StatusFilter = 'all' | 'published' | 'draft';

const AdminPostsPage: React.FC = () => {
    const { posts, isPostsLoading, deletePost, fetchPosts } = usePosts();
    const [searchTerm, setSearchTerm] = React.useState('');
    const [statusFilter, setStatusFilter] = React.useState<StatusFilter>('all');
    
    const navigate = ReactRouterDOM.useNavigate();

    const filteredPosts = React.useMemo(() => {
        return posts
            .filter(post => {
                if (statusFilter === 'all') return true;
                return post.status === statusFilter;
            })
            .filter(post => 
                post.title.toLowerCase().includes(searchTerm.toLowerCase())
            );
    }, [posts, searchTerm, statusFilter]);

    const handleDelete = async (id: string, title: string) => {
        if (window.confirm(`Are you sure you want to delete the post "${title}"?`)) {
            try {
                await deletePost(id);
            } catch (error) {
                toast.error("Failed to delete post.");
            }
        }
    };
    
    React.useEffect(() => {
        // Refresh posts when component mounts in case of status changes from editor
        fetchPosts();
    }, []);

    return (
        <div>
            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Manage Posts</h1>
                <ReactRouterDOM.Link to="/admin/editor" className="inline-flex items-center gap-2 bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                    <PlusIcon /> New Post
                </ReactRouterDOM.Link>
            </div>

            <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-md">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <input
                        type="text"
                        placeholder="Search posts..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                    <div className="flex items-center space-x-2 bg-slate-100 dark:bg-slate-700 p-1 rounded-md">
                        {(['all', 'published', 'draft'] as StatusFilter[]).map(status => (
                            <button
                                key={status}
                                onClick={() => setStatusFilter(status)}
                                className={`w-full text-center px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${statusFilter === status ? 'bg-white dark:bg-slate-800 text-blue-600 shadow' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'}`}
                            >
                                {status.charAt(0).toUpperCase() + status.slice(1)}
                            </button>
                        ))}
                    </div>
                </div>

                {isPostsLoading ? <Spinner /> : (
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
                        <thead className="bg-slate-50 dark:bg-slate-700">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">Title</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">Status</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">Created</th>
                                <th scope="col" className="relative px-6 py-3"><span className="sr-only">Actions</span></th>
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-slate-800 divide-y divide-slate-200 dark:divide-slate-700">
                            {filteredPosts.map(post => (
                                <tr key={post.id}>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm font-medium text-slate-900 dark:text-white">{post.title}</div>
                                        <div className="text-xs text-slate-500">{post.category}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${post.status === 'published' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'}`}>
                                            {post.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">
                                        {new Date(post.createdAt).toLocaleDateString()}
                                    </td>

                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                                        <button onClick={() => navigate(`/admin/editor/${post.id}`)} className="p-2 text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-200"><EditIcon /></button>
                                        <button onClick={() => handleDelete(post.id, post.title)} className="p-2 text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-200"><TrashIcon /></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                     {filteredPosts.length === 0 && (
                        <p className="text-center py-8 text-slate-500 dark:text-slate-400">No posts found.</p>
                     )}
                </div>
                )}
            </div>
        </div>
    );
};

export default AdminPostsPage;
