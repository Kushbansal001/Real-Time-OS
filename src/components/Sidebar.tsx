import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Book, Layers, Cpu, PlayCircle, BarChart3, Settings2, GraduationCap } from 'lucide-react';
import clsx from 'clsx';

const Sidebar = () => {
  const location = useLocation();

  const navigation = [
    { name: 'Project Overview', path: '/', icon: <LayoutDashboard size={18} /> },
    { name: 'Theory Module', path: '/theory', icon: <Book size={18} /> },
    { name: 'Algorithms', path: '/rtos-algorithms', icon: <Layers size={18} /> },
    { name: 'RTOS Simulator', path: '/rtos-simulator', icon: <Cpu size={18} /> },
    { name: 'Process Scheduler', path: '/general-scheduler', icon: <PlayCircle size={18} /> },
    { name: 'Metrics Analysis', path: '/comparison', icon: <BarChart3 size={18} /> },
  ];

  return (
    <div className="w-64 h-screen fixed left-0 top-0 bg-surface border-r border-border flex flex-col z-50">
      {/* Brand Header */}
      <div className="h-16 flex items-center gap-3 px-6 border-b border-border">
        <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center shadow-glow-sm">
          <Settings2 className="text-white" size={18} />
        </div>
        <div>
          <h1 className="font-bold text-sm tracking-tight text-white leading-none">OS Lab</h1>
          {/* Capstone v2.0 removed here */}
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 py-6 px-3 space-y-1">
        <div className="px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-textMuted">Main Menu</div>
        {navigation.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={clsx(
              'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200',
              location.pathname === item.path
                ? 'bg-primary/10 text-primary'
                : 'text-textMuted hover:text-white hover:bg-surfaceHighlight'
            )}
          >
            {item.icon}
            {item.name}
          </Link>
        ))}
      </div>

      {/* User / Academic Footer */}
      <div className="p-4 border-t border-border bg-surfaceHighlight/30">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-surface border border-border flex items-center justify-center text-textMuted">
            <GraduationCap size={18} />
          </div>
          <div className="flex-1 min-w-0">
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;