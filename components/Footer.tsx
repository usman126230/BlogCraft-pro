import * as React from 'react';
import { useSettings } from '../context/SettingsContext';

const Footer: React.FC = () => {
  const { settings } = useSettings();
  return (
    <footer className="bg-slate-100 dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700">
      <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-slate-500 dark:text-slate-400">
        <p>&copy; {new Date().getFullYear()} {settings?.siteTitle || 'BlogCraft Pro'}. All rights reserved.</p>
        <p className="text-sm mt-1">Powered by React, Tailwind CSS, and the Google Gemini API.</p>
      </div>
    </footer>
  );
};

export default Footer;