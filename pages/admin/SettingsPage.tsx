import * as React from 'react';
import { useSettings } from '../../context/SettingsContext';
import Spinner from '../../components/Spinner';

const SettingsPage: React.FC = () => {
    const { settings, updateSettings, isSettingsLoading } = useSettings();
    const [siteTitle, setSiteTitle] = React.useState('');
    const [siteDescription, setSiteDescription] = React.useState('');
    const [logoUrl, setLogoUrl] = React.useState('');

    React.useEffect(() => {
        if (settings) {
            setSiteTitle(settings.siteTitle);
            setSiteDescription(settings.siteDescription);
            setLogoUrl(settings.logoUrl);
        }
    }, [settings]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        updateSettings({ siteTitle, siteDescription, logoUrl });
    };

    if (isSettingsLoading && !settings) {
        return <Spinner size="lg" />;
    }
    
    return (
        <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">Site Settings</h1>
            <div className="bg-white dark:bg-slate-800 p-8 rounded-lg shadow-md">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="siteTitle" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Site Title</label>
                        <input
                            type="text"
                            id="siteTitle"
                            value={siteTitle}
                            onChange={(e) => setSiteTitle(e.target.value)}
                            className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm"
                        />
                    </div>
                    <div>
                        <label htmlFor="siteDescription" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Site Description</label>
                        <textarea
                            id="siteDescription"
                            value={siteDescription}
                            onChange={(e) => setSiteDescription(e.target.value)}
                            rows={3}
                            className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm"
                            placeholder="A short description of your blog"
                        />
                    </div>
                    <div>
                        <label htmlFor="logoUrl" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Logo URL</label>
                        <input
                            type="url"
                            id="logoUrl"
                            value={logoUrl}
                            onChange={(e) => setLogoUrl(e.target.value)}
                            className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm"
                            placeholder="https://example.com/logo.png"
                        />
                        {logoUrl && <img src={logoUrl} alt="Logo preview" className="mt-4 h-10 w-auto bg-slate-200 p-1 rounded" />}
                    </div>

                    <div className="text-right pt-4 border-t border-slate-200 dark:border-slate-700">
                        <button
                            type="submit"
                            disabled={isSettingsLoading}
                            className="inline-flex justify-center py-2 px-6 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-400"
                        >
                            {isSettingsLoading ? 'Saving...' : 'Save Settings'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default SettingsPage;
