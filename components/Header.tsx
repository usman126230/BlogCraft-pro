import * as React from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';
import { LogoIcon, MenuIcon, CloseIcon } from './Icons';

const Header: React.FC = () => {
  const { currentUser, logout } = useAuth();
  const { settings } = useSettings();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const navigate = ReactRouterDOM.useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMobileMenuOpen(false);
  };

  const NavLinks: React.FC<{isMobile?: boolean}> = ({ isMobile = false}) => (
    <>
      {currentUser ? (
        <>
          <ReactRouterDOM.Link
            to="/admin"
            className={`font-medium ${isMobile ? 'text-lg text-slate-800 dark:text-slate-200' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'}`}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Dashboard
          </ReactRouterDOM.Link>
          <ReactRouterDOM.Link
            to="/admin/profile"
            className={`flex items-center gap-2 font-medium ${isMobile ? 'text-lg' : ''}`}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <img src={currentUser.avatar} alt={currentUser.name} className="w-8 h-8 rounded-full" />
            <span className={isMobile ? 'text-slate-800 dark:text-slate-200' : 'text-slate-600 dark:text-slate-300'}>{currentUser.name}</span>
          </ReactRouterDOM.Link>
          <button
            onClick={handleLogout}
            className={`font-medium ${isMobile ? 'text-lg text-red-500' : 'text-slate-600 dark:text-slate-300 hover:text-red-500 dark:hover:text-red-400'}`}
          >
            Logout
          </button>
        </>
      ) : (
        <ReactRouterDOM.Link
          to="/login"
          onClick={() => setIsMobileMenuOpen(false)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"
        >
          Log In / Sign Up
        </ReactRouterDOM.Link>
      )}
    </>
  );

  return (
    <>
      <header className="sticky top-0 bg-slate-50/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 z-50">
        <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <ReactRouterDOM.Link to="/" className="flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white">
              {settings?.logoUrl ? <img src={settings.logoUrl} alt="Logo" className="h-8 w-auto" /> : <LogoIcon />}
              {settings?.siteTitle || 'BlogCraft Pro'}
            </ReactRouterDOM.Link>
            <div className="hidden md:flex items-center space-x-6">
              <NavLinks />
            </div>
            <div className="md:hidden">
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                {isMobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
              </button>
            </div>
          </div>
        </nav>
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 w-full bg-slate-100 dark:bg-slate-800 p-4 shadow-lg">
            <div className="flex flex-col items-start space-y-4">
              <NavLinks isMobile={true}/>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;