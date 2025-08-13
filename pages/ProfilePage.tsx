
import * as React from 'react';
import { useAuth } from '../context/AuthContext';
import Spinner from '../components/Spinner';

const ProfilePage: React.FC = () => {
  const { currentUser, updateUser, isAuthLoading } = useAuth();
  const [name, setName] = React.useState('');
  const [bio, setBio] = React.useState('');
  const [socials, setSocials] = React.useState({ twitter: '', github: '', website: '' });

  React.useEffect(() => {
    if (currentUser) {
      setName(currentUser.name);
      setBio(currentUser.bio);
      setSocials({
        twitter: currentUser.socials.twitter || '',
        github: currentUser.socials.github || '',
        website: currentUser.socials.website || '',
      });
    }
  }, [currentUser]);

  const handleSocialChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSocials(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({ name, bio, socials });
  };
  
  if (isAuthLoading || !currentUser) {
    return <Spinner size="lg" className="mt-16" />;
  }

  return (
    <div className="max-w-3xl mx-auto">
        <div className="bg-white dark:bg-slate-800 p-8 rounded-lg shadow-md">
            <div className="flex items-center space-x-6 mb-8">
                <img src={currentUser.avatar} alt={currentUser.name} className="w-24 h-24 rounded-full shadow-lg" />
                <div>
                    <h1 className="text-3xl font-bold">{currentUser.name}</h1>
                    <p className="text-slate-500 dark:text-slate-400">{currentUser.email}</p>
                </div>
            </div>
        
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Name</label>
                    <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                </div>
                <div>
                    <label htmlFor="bio" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Bio</label>
                    <textarea
                        id="bio"
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        rows={3}
                        className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        placeholder="A short bio about yourself"
                    />
                </div>

                <h3 className="text-lg font-medium text-slate-900 dark:text-white pt-4 border-t border-slate-200 dark:border-slate-700">Social Links</h3>
                
                <div>
                    <label htmlFor="twitter" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Twitter URL</label>
                    <input type="url" id="twitter" name="twitter" value={socials.twitter} onChange={handleSocialChange} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm" />
                </div>
                <div>
                    <label htmlFor="github" className="block text-sm font-medium text-slate-700 dark:text-slate-300">GitHub URL</label>
                    <input type="url" id="github" name="github" value={socials.github} onChange={handleSocialChange} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm" />
                </div>
                <div>
                    <label htmlFor="website" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Website URL</label>
                    <input type="url" id="website" name="website" value={socials.website} onChange={handleSocialChange} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm" />
                </div>

                <div className="text-right">
                    <button
                        type="submit"
                        disabled={isAuthLoading}
                        className="inline-flex justify-center py-2 px-6 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-400"
                    >
                        {isAuthLoading ? 'Saving...' : 'Save Changes'}
                    </button>
                </div>
            </form>
        </div>
    </div>
  );
};

export default ProfilePage;
