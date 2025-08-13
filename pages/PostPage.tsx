import * as React from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { usePosts } from '../context/PostContext';
import { useAuth } from '../context/AuthContext';
import Spinner from '../components/Spinner';
import { Post } from '../types';
import { CalendarIcon, UserIcon, EditIcon, TagIcon, ArrowLeftIcon } from '../components/Icons';
import { toast } from 'sonner';

const PostPage: React.FC = () => {
  const { id } = ReactRouterDOM.useParams<{ id: string }>();
  const navigate = ReactRouterDOM.useNavigate();
  const { getPostById } = usePosts();
  const { currentUser } = useAuth();
  const [post, setPost] = React.useState<Post | null | undefined>(undefined);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    if (id) {
      const fetchPost = async () => {
        setIsLoading(true);
        try {
          const foundPost = await getPostById(id);
          if (foundPost) {
            setPost(foundPost);
          } else {
            throw new Error("Post not found");
          }
        } catch (error) {
          toast.error("Could not load post.");
          setPost(null); 
        } finally {
          setIsLoading(false);
        }
      };
      fetchPost();
    }
  }, [id, getPostById]);

  
  if (isLoading) {
    return <Spinner size="lg" className="mt-16" />;
  }

  if (!post) {
    return (
      <div className="text-center py-16">
        <h2 className="text-3xl font-bold">Post not found</h2>
        <ReactRouterDOM.Link to="/" className="mt-4 inline-block text-blue-600 hover:underline">Go back home</ReactRouterDOM.Link>
      </div>
    );
  }
  
  const isAuthor = currentUser && currentUser.id === post.authorId;

  return (
    <article className="max-w-4xl mx-auto bg-white dark:bg-slate-800 rounded-lg shadow-xl overflow-hidden">
       {isAuthor && (
        <div className="p-3 bg-slate-100 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
            <ReactRouterDOM.Link to="/admin/posts" className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors">
                <ArrowLeftIcon />
                <span>Back to All Posts</span>
            </ReactRouterDOM.Link>
            <ReactRouterDOM.Link to={`/admin/editor/${post.id}`} className="flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 bg-blue-100 dark:bg-blue-900/50 px-3 py-1.5 rounded-lg transition-colors">
                <EditIcon /> 
                <span>Edit Post</span>
            </ReactRouterDOM.Link>
        </div>
      )}
      {post.featured_image && (
        <img src={post.featured_image} alt={post.title} className="w-full h-auto max-h-[500px] object-cover" />
      )}
      <div className="p-6 sm:p-8 lg:p-12">
        <p className="text-base font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">{post.category}</p>
        <h1 className="text-4xl md:text-5xl font-extrabold font-serif text-slate-900 dark:text-white my-3">{post.title}</h1>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-slate-500 dark:text-slate-400 mb-8">
          <div className="flex items-center gap-2">
            <UserIcon className="w-5 h-5" />
            <span>{post.authorName}</span>
          </div>
          <div className="flex items-center gap-2">
            <CalendarIcon className="w-5 h-5" />
            <time dateTime={post.createdAt}>
              {new Date(post.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </time>
          </div>
        </div>

        {/* Use Quill's CSS for consistent rendering */}
        <div 
            className="prose prose-lg dark:prose-invert max-w-none ql-editor"
            dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {post.tags && post.tags.length > 0 && (
          <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-700">
            <h3 className="flex items-center gap-2 font-semibold text-slate-800 dark:text-slate-200 mb-3">
              <TagIcon /> Tags
            </h3>
            <div className="flex flex-wrap gap-2">
              {post.tags.map(tag => (
                <span key={tag} className="bg-slate-200 dark:bg-slate-700 text-sm font-medium px-3 py-1 rounded-full">{tag}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
};

export default PostPage;