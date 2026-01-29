import { Link } from 'react-router-dom';
import { ArrowRight, Activity, BarChart2, Clock, GitMerge } from 'lucide-react';
import Layout from '../components/Layout';
import { useSound } from '../hooks/useSound'; // Import Sound

const Home = () => {
  const { playClick, playHover } = useSound(); // Hook

  return (
    <Layout>
      <div className="flex flex-col items-center text-center pt-20 pb-24 max-w-5xl mx-auto">
        
        {/* Badge */}
        <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <span className="px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold tracking-wide">
            Educational Tool for Computer Science
          </span>
        </div>

        {/* Main Title */}
        <h1 className="text-6xl md:text-7xl font-bold tracking-tight text-white mb-4 animate-in fade-in slide-in-from-bottom-6 duration-700">
          RTOS Task Scheduling <br />
          <span className="text-gradient">Simulator</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg text-zinc-400 max-w-2xl mb-10 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
          An interactive platform for visualizing and understanding real-time operating system 
          scheduling algorithms. Perfect for students and educators.
        </p>

        {/* Buttons (WITH SOUND) */}
        <div className="flex gap-4 mb-20 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-200">
          <Link 
            to="/rtos-simulator" 
            className="btn-primary"
            onClick={playClick}
            onMouseEnter={playHover}
          >
            Open RTOS Simulator <ArrowRight size={18} />
          </Link>
          <Link 
            to="/theory" 
            className="btn-secondary"
            onClick={playClick}
            onMouseEnter={playHover}
          >
            Explore Theory
          </Link>
        </div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-4 gap-6 w-full text-left animate-in fade-in slide-in-from-bottom-12 duration-700 delay-300">
          
          {/* Card 1 */}
          <div className="card-modern group cursor-pointer" onMouseEnter={playHover}>
            <div className="mb-4 text-blue-500 group-hover:scale-110 transition-transform duration-300">
              <Activity size={28} />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">Interactive Scheduling</h3>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Configure tasks with custom arrival times, execution times, deadlines, and priorities.
            </p>
          </div>

          {/* Card 2 */}
          <div className="card-modern group cursor-pointer" onMouseEnter={playHover}>
            <div className="mb-4 text-purple-500 group-hover:scale-110 transition-transform duration-300">
              <BarChart2 size={28} />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">Gantt Chart Visualization</h3>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Real-time animated visualization of task execution and preemption patterns.
            </p>
          </div>

          {/* Card 3 */}
          <div className="card-modern group cursor-pointer" onMouseEnter={playHover}>
            <div className="mb-4 text-green-500 group-hover:scale-110 transition-transform duration-300">
              <Clock size={28} />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">Deadline Analysis</h3>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Track deadline misses, CPU utilization, and performance metrics in real-time.
            </p>
          </div>

          {/* Card 4 */}
          <div className="card-modern group cursor-pointer" onMouseEnter={playHover}>
            <div className="mb-4 text-orange-500 group-hover:scale-110 transition-transform duration-300">
              <GitMerge size={28} />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">Algorithm Comparison</h3>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Compare RMS, EDF, FCFS, SJF, SRTF, Round Robin, and Priority scheduling.
            </p>
          </div>

        </div>
      </div>
    </Layout>
  );
};

export default Home;