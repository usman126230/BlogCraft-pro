
import * as React from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import ReactQuill from 'react-quill';
import { useAuth } from '../../context/AuthContext';
import { usePosts } from '../../context/PostContext';
import * as geminiService from '../../services/geminiService';
import { SparklesIcon, SaveIcon } from '../../components/Icons';
import Spinner from '../../components/Spinner';
import { toast } from 'sonner';

type AiTask = 'content' | 'title' | 'summary' | 'image' | null;

const EditorPage: React.FC = () => {
  const { id } = ReactRouterDOM.useParams<{ id: string }>();
  const navigate = ReactRouterDOM.useNavigate();
  const { currentUser } = useAuth();
  const { getPostById, addPost, updatePost } = usePosts();

  const [title, setTitle] = React.useState('');
  const [content, setContent] = React.useState('');
  const [excerpt, setExcerpt] = React.useState('');
  const [status, setStatus] = React.useState<'draft' | 'published'>('draft');
  const [category, setCategory] = React.useState('');
  const [tags, setTags] = React.useState(''); // Stored as comma-separated string in UI
  const [featuredImage, setFeaturedImage] = React.useState<string | undefined>(undefined);

  const [isLoading, setIsLoading] = React.useState(!!id);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [aiTask, setAiTask] = React.useState<AiTask>(null);

  React.useEffect(() => {
    if (!currentUser) {
      toast.error("You must be logged in to create or edit posts.");
      navigate('/login');
    }
  }, [currentUser, navigate]);

  React.useEffect(() => {
    if (id) {
      const fetchPost = async () => {
        setIsLoading(true);
        try {
            const post = await getPostById(id);
            if (post) {
                if (post.authorId !== currentUser?.id) {
                    toast.error("You are not authorized to edit this post.");
                    navigate('/admin/posts');
                } else {
                    setTitle(post.title);
                    setContent(post.content);
                    setExcerpt(post.excerpt);
                    setStatus(post.status);
                    setCategory(post.category);
                    setTags(post.tags.join(', '));
                    setFeaturedImage(post.featured_image);
                }
            } else {
                toast.error("Post not found.");
                navigate('/admin/editor');
            }
        } catch (error) {
            toast.error("Failed to load post data.");
        } finally {
            setIsLoading(false);
        }
      }
      fetchPost();
    }
  }, [id, getPostById, currentUser, navigate]);

  const handleStreamContent = React.useCallback(async () => {
    if (!title) {
        toast.info("Please enter a title first to generate content.");
        return;
    }
    setAiTask('content');
    setContent('');
    try {
        const stream = await geminiService.streamPostContent(title);
        let fullContent = '';
        for await (const chunk of stream) {
            fullContent += chunk.text;
            setContent(fullContent);
        }
    } catch (error) {
        toast.error("Failed to generate post content.");
        console.error(error);
    } finally {
        setAiTask(null);
    }
  }, [title]);
  
  const handleGenerateImage = React.useCallback(async () => {
    const prompt = title || content.substring(0, 200);
    if (!prompt) {
        toast.info("Please enter a title or some content to generate an image.");
        return;
    }
    setAiTask('image');
    setFeaturedImage(undefined);
    try {
        const b64Image = await geminiService.generateImage(prompt);
        setFeaturedImage(b64Image);
        toast.success("Image generated successfully!");
    } catch (error) {
        toast.error("Failed to generate image.");
        console.error(error);
    } finally {
        setAiTask(null);
    }
  }, [title, content]);

  const handleSubmit = async (e: React.FormEvent, publish: boolean = false) => {
    e.preventDefault();
    if (!title || !content || !currentUser) {
        toast.warning("Title and content are required.");
        return;
    }
    setIsSubmitting(true);
    try {
        let finalExcerpt = excerpt;
        if (!finalExcerpt) {
            toast.info("Generating a summary for the excerpt...");
            finalExcerpt = await geminiService.generateSummary(content);
            setExcerpt(finalExcerpt);
            toast.success("Excerpt generated automatically.");
        }

        const postStatus: 'draft' | 'published' = publish ? 'published' : 'draft';
        const postData = { 
            title, 
            content, 
            excerpt: finalExcerpt,
            featured_image: featuredImage, 
            authorId: currentUser.id,
            status: postStatus,
            category,
            tags: tags.split(',').map(t => t.trim()).filter(Boolean),
        };
        
        if (id) {
            await updatePost(id, postData);
            navigate(`/admin/posts`);
        } else {
            const newPost = await addPost(postData);
            navigate(`/admin/editor/${newPost.id}`);
        }
    } catch (error) {
        toast.error("Failed to save post.");
        console.error(error);
    } finally {
        setIsSubmitting(false);
    }
  };

  if (isLoading) return <Spinner size="lg" />;

  const AITool: React.FC<{
    label: string,
    onClick: () => void,
    isLoading: boolean,
    disabled?: boolean
  }> = ({ label, onClick, isLoading, disabled }) => (
    <button
      type="button"
      onClick={onClick}
      disabled={isLoading || disabled}
      className="flex items-center justify-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors bg-indigo-100 text-indigo-700 hover:bg-indigo-200 dark:bg-indigo-900/50 dark:text-indigo-300 dark:hover:bg-indigo-900/80 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {isLoading ? <Spinner size="sm" /> : <SparklesIcon className="w-4 h-4" />}
      {isLoading ? 'Working...' : label}
    </button>
  );

  return (
    <form className="grid grid-cols-1 lg:grid-cols-3 gap-8" onSubmit={(e) => handleSubmit(e)}>
      {/* Main Content */}
      <div className="lg:col-span-2 space-y-6">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{id ? 'Edit Post' : 'Create a New Post'}</h1>
        <div className="p-6 bg-white dark:bg-slate-800 rounded-lg shadow-md">
          <label htmlFor="title" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Title</label>
          <input id="title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Your captivating title"
            className="w-full mt-1 p-3 text-lg bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500" required />
        </div>
        <div className="p-6 bg-white dark:bg-slate-800 rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-2">
                <label htmlFor="content" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Content</label>
                <AITool label="Write with AI" onClick={handleStreamContent} isLoading={aiTask === 'content'} disabled={!title || isSubmitting} />
            </div>
          <ReactQuill theme="snow" value={content} onChange={setContent} className="bg-white dark:text-slate-200 dark:[&>div>div]:border-slate-600" />
        </div>
      </div>

      {/* Sidebar */}
      <div className="lg:col-span-1 space-y-6">
        <div className="p-6 bg-white dark:bg-slate-800 rounded-lg shadow-md space-y-4">
             <h2 className="text-lg font-semibold border-b border-slate-200 dark:border-slate-700 pb-2">Publish</h2>
             <div>
                <span className="text-sm font-medium">Status: </span>
                <span className={`font-bold ${status === 'published' ? 'text-green-600' : 'text-yellow-600'}`}>{status}</span>
             </div>
             <div className="flex flex-wrap gap-2">
                <button type="submit" onClick={(e) => handleSubmit(e, false)} disabled={isSubmitting}
                    className="flex-1 text-center px-4 py-2 text-sm font-bold rounded-lg transition-colors bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 disabled:opacity-50">
                    <SaveIcon className="w-4 h-4 inline-block mr-2" /> Save Draft
                </button>
                <button type="submit" onClick={(e) => handleSubmit(e, true)} disabled={isSubmitting}
                    className="flex-1 text-center px-4 py-2 text-sm font-bold text-white rounded-lg transition-colors bg-blue-600 hover:bg-blue-700 disabled:opacity-50">
                    {isSubmitting ? <Spinner size="sm" /> : (status === 'published' ? 'Update' : 'Publish')}
                </button>
             </div>
        </div>
        <div className="p-6 bg-white dark:bg-slate-800 rounded-lg shadow-md space-y-2">
            <label className="text-lg font-semibold block">Details</label>
            <div>
                <label htmlFor="category" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Category</label>
                <input id="category" type="text" value={category} onChange={e => setCategory(e.target.value)} className="w-full mt-1 p-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg"/>
            </div>
            <div>
                <label htmlFor="tags" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Tags (comma-separated)</label>
                <input id="tags" type="text" value={tags} onChange={e => setTags(e.target.value)} className="w-full mt-1 p-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg"/>
            </div>
        </div>
        <div className="p-6 bg-white dark:bg-slate-800 rounded-lg shadow-md space-y-2">
            <div className="flex justify-between items-center">
                <label className="text-lg font-semibold">Featured Image</label>
                <AITool label="Generate" onClick={handleGenerateImage} isLoading={aiTask === 'image'} disabled={isSubmitting}/>
            </div>
            <div className="w-full h-48 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center">
                {aiTask === 'image' && <Spinner/>}
                {featuredImage && aiTask !== 'image' && <img src={featuredImage} alt="Featured" className="w-full h-full object-cover rounded-lg"/>}
                {!featuredImage && aiTask !== 'image' && <span className="text-sm text-slate-500">No image</span>}
            </div>
        </div>
         <div className="p-6 bg-white dark:bg-slate-800 rounded-lg shadow-md space-y-2">
            <label htmlFor="excerpt" className="text-lg font-semibold block">Excerpt</label>
            <textarea id="excerpt" value={excerpt} onChange={e => setExcerpt(e.target.value)} rows={4} className="w-full mt-1 p-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg"
            placeholder="A short summary of the post..."></textarea>
        </div>
      </div>
    </form>
  );
};

export default EditorPage;
