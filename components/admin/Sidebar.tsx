import * as React from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useSettings } from '../../context/SettingsContext';
import { DashboardIcon, PostIcon, SettingsIcon, UserIcon, LogoutIcon, LogoIcon, HomeIcon } from '../Icons';

const Sidebar: React.FC = () => {
    const { logout } = useAuth();
    const { settings } = useSettings();
    const location = ReactRouterDOM.useLocation();

    const navLinkClasses = (path: string) => 
        `flex items-center px-4 py-2 rounded-lg transition-colors duration-200 ${
            location.pathname.startsWith(path) 
            ? 'bg-blue-600 text-white' 
            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
        }`;

    return (
        <div className="hidden md:flex flex-col w-64 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-center h-20 border-b border-slate-200 dark:border-slate-700">
                 <ReactRouterDOM.Link to="/" className="flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white">
                    {settings?.logoUrl ? <img src={settings.logoUrl} alt="Logo" className="h-8 w-auto" /> : <LogoIcon />}
                    <span className="truncate">{settings?.siteTitle || 'BlogCraft Pro'}</span>
                </ReactRouterDOM.Link>
            </div>
            <div className="flex-1 p-4 space-y-2 overflow-y-auto">
                <nav>
                    <ReactRouterDOM.NavLink to="/admin/dashboard" className={navLinkClasses('/admin/dashboard')}>
                        <DashboardIcon className="w-5 h-5 mr-3" />
                        Dashboard
                    </ReactRouterDOM.NavLink>
                    <ReactRouterDOM.NavLink to="/admin/posts" className={navLinkClasses('/admin/posts')}>
                        <PostIcon className="w-5 h-5 mr-3" />
                        Posts
                    </ReactRouterDOM.NavLink>
                    <ReactRouterDOM.NavLink to="/admin/settings" className={navLinkClasses('/admin/settings')}>
                        <SettingsIcon className="w-5 h-5 mr-3" />
                        Settings
                    </ReactRouterDOM.NavLink>
                    <ReactRouterDOM.NavLink to="/admin/profile" className={navLinkClasses('/admin/profile')}>
                        <UserIcon className="w-5 h-5 mr-3" />
                        Profile
                    </ReactRouterDOM.NavLink>
                </nav>
            </div>
            <div className="p-4 border-t border-slate-200 dark:border-slate-700 space-y-2">
                 <ReactRouterDOM.Link to="/" className={navLinkClasses('/') + ' justify-center'}>
                    <HomeIcon className="w-5 h-5 mr-3" />
                    View Site
                </ReactRouterDOM.Link>
                <button onClick={logout} className="flex items-center justify-center w-full px-4 py-2 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/50">
                    <LogoutIcon className="w-5 h-5 mr-3" />
                    Logout
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
