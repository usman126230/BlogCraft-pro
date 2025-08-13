import * as React from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { Toaster } from 'sonner';

import Header from './components/Header';
import Footer from './components/Footer';
import AdminLayout from './components/admin/AdminLayout';
import ProtectedRoute from './components/ProtectedRoute';

import HomePage from './pages/HomePage';
import PostPage from './pages/PostPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/admin/DashboardPage';
import AdminPostsPage from './pages/admin/AdminPostsPage';
import AdminEditorPage from './pages/admin/AdminEditorPage';
import SettingsPage from './pages/admin/SettingsPage';
import ProfilePage from './pages/ProfilePage';

// Layout for public-facing pages
const PublicLayout = () => (
  <>
    <Header />
    <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <ReactRouterDOM.Outlet />
    </main>
    <Footer />
  </>
);

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Toaster richColors position="top-center" />
      <ReactRouterDOM.Routes>
        {/* Public Routes */}
        <ReactRouterDOM.Route element={<PublicLayout />}>
          <ReactRouterDOM.Route path="/" element={<HomePage />} />
          <ReactRouterDOM.Route path="/post/:id" element={<PostPage />} />
        </ReactRouterDOM.Route>

        {/* Auth Routes (No main layout) */}
        <ReactRouterDOM.Route path="/login" element={<LoginPage />} />
        <ReactRouterDOM.Route path="/register" element={<RegisterPage />} />

        {/* Admin Dashboard Routes */}
        <ReactRouterDOM.Route 
          path="/admin" 
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <ReactRouterDOM.Route index element={<ReactRouterDOM.Navigate to="dashboard" replace />} />
          <ReactRouterDOM.Route path="dashboard" element={<DashboardPage />} />
          <ReactRouterDOM.Route path="posts" element={<AdminPostsPage />} />
          <ReactRouterDOM.Route path="editor" element={<AdminEditorPage />} />
          <ReactRouterDOM.Route path="editor/:id" element={<AdminEditorPage />} />
          <ReactRouterDOM.Route path="settings" element={<SettingsPage />} />
          <ReactRouterDOM.Route path="profile" element={<ProfilePage />} />
        </ReactRouterDOM.Route>
      </ReactRouterDOM.Routes>
    </div>
  );
};

export default App;