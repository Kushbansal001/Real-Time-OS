import { ReactNode } from 'react';
import Sidebar from './Sidebar';

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen bg-background text-slate-100 flex">
      {/* Fixed Sidebar */}
      <Sidebar />
      
      {/* Main Content Area (Pushed right by 16rem/64px) */}
      <main className="flex-1 ml-64 p-8 lg:p-12 animate-in fade-in duration-500">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
