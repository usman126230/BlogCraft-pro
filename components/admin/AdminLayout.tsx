import * as React from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import Sidebar from './Sidebar';

const AdminLayout: React.FC = () => {
    return (
        <div className="flex h-screen bg-slate-100 dark:bg-slate-900">
            <Sidebar />
            <div className="flex-1 flex flex-col overflow-hidden">
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-100 dark:bg-slate-900">
                    <div className="container mx-auto px-6 py-8">
                        <ReactRouterDOM.Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
