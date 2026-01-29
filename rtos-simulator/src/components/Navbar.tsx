import { Link, useLocation } from 'react-router-dom';
import { Cpu, BookOpen, Activity, PlayCircle, Layers, BarChart2 } from 'lucide-react';
import clsx from 'clsx';

const Navbar = () => {
  const location = useLocation();

  const links = [
    { name: 'Home', path: '/', icon: <Cpu size={18} /> },
    { name: 'Theory', path: '/theory', icon: <BookOpen size={18} /> },
    { name: 'RTOS Algorithms', path: '/rtos-algorithms', icon: <Layers size={18} /> },
    { name: 'RTOS Simulator', path: '/rtos-simulator', icon: <Activity size={18} /> },
    { name: 'General Scheduler', path: '/general-scheduler', icon: <PlayCircle size={18} /> },
    { name: 'Comparison', path: '/comparison', icon: <BarChart2 size={18} /> },
  ];

  return (
    <nav className="border-b border-gray-800 bg-surface/50 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="bg-primary/20 p-2 rounded-lg text-primary">
              <Cpu size={24} />
            </div>
            <span className="font-bold text-xl tracking-tight text-gray-100">RTOS Sim</span>
          </div>
          
          <div className="hidden md:flex space-x-1">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={clsx(
                  'flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                  location.pathname === link.path
                    ? 'bg-primary/10 text-primary'
                    : 'text-gray-400 hover:text-gray-100 hover:bg-gray-800'
                )}
              >
                {link.icon}
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;