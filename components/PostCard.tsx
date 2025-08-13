import * as React from 'react';
import { Post } from '../types';
import * as ReactRouterDOM from 'react-router-dom';
import { CalendarIcon, UserIcon } from './Icons';

interface PostCardProps {
  post: Post;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  return (
    <article className="bg-white dark:bg-slate-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col">
      <ReactRouterDOM.Link to={`/post/${post.id}`} className="block">
        {post.featured_image ? (
          <img src={post.featured_image} alt={post.title} className="w-full h-56 object-cover" />
        ) : (
          <div className="w-full h-56 bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
            <span className="text-slate-500">No Image</span>
          </div>
        )}
      </ReactRouterDOM.Link>
      <div className="p-6 flex-grow flex flex-col">
        <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">{post.category || 'Uncategorized'}</p>
        <h2 className="text-2xl font-bold font-serif text-slate-900 dark:text-white my-2">
          <ReactRouterDOM.Link to={`/post/${post.id}`} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            {post.title}
          </ReactRouterDOM.Link>
        </h2>
        <p className="text-slate-600 dark:text-slate-300 mb-4 flex-grow">{post.excerpt}</p>
        <div className="mt-auto pt-4 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <UserIcon className="w-4 h-4" />
            <span>{post.authorName}</span>
          </div>
          <div className="flex items-center gap-2">
            <CalendarIcon className="w-4 h-4" />
            <time dateTime={post.createdAt}>
              {new Date(post.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </time>
          </div>
        </div>
      </div>
    </article>
  );
};

export default PostCard;