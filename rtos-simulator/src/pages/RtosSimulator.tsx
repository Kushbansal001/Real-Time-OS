import { useState } from 'react';
import { Play, Plus, Trash2, Cpu, CheckCircle2, Clock, AlertTriangle, Layers, Info } from 'lucide-react';
import Layout from '../components/Layout';
import GanttChart from '../components/GanttChart';
import { Task, SimulationResult } from '../utils/types';
import { solveRTOS, generateColor } from '../utils/scheduler';
import { useSound } from '../hooks/useSound';

const DEFAULT_TASKS: Task[] = [
   { id: 1, name: 'T1', arrivalTime: 0, burstTime: 1, deadline: 4, period: 4, priority: 1, color: '#3b82f6' },
   { id: 2, name: 'T2', arrivalTime: 0, burstTime: 2, deadline: 5, period: 5, priority: 2, color: '#10b981' },
   { id: 3, name: 'T3', arrivalTime: 0, burstTime: 3, deadline: 10, period: 10, priority: 3, color: '#f59e0b' },
];

const RtosSimulator = () => {
   const [tasks, setTasks] = useState<Task[]>(DEFAULT_TASKS);
   const [algo, setAlgo] = useState<'RMS' | 'EDF' | 'DM' | 'FIXED'>('RMS');
   const [overhead] = useState(0);
   const [simDuration, setSimDuration] = useState(20);
   const [result, setResult] = useState<SimulationResult | null>(null);
   const { playClick, playRun, playSuccess, playError } = useSound();

   const loadScenario = (type: 'ALL_MET' | 'MISS') => {
      playClick();
      setResult(null);
      if (type === 'ALL_MET') {
         setTasks([
            { id: 1, name: 'T1', arrivalTime: 0, burstTime: 1, deadline: 4, period: 4, priority: 1, color: '#3b82f6' },
            { id: 2, name: 'T2', arrivalTime: 0, burstTime: 2, deadline: 6, period: 6, priority: 2, color: '#10b981' },
            { id: 3, name: 'T3', arrivalTime: 0, burstTime: 3, deadline: 12, period: 12, priority: 3, color: '#f59e0b' },
         ]);
         setAlgo('RMS');
         setSimDuration(24);
      } else if (type === 'MISS') {
         setTasks([
            { id: 1, name: 'T1', arrivalTime: 0, burstTime: 1, deadline: 4, period: 4, priority: 1, color: '#3b82f6' },
            { id: 2, name: 'T2', arrivalTime: 0, burstTime: 2, deadline: 6, period: 6, priority: 2, color: '#10b981' },
            { id: 3, name: 'T3', arrivalTime: 0, burstTime: 3, deadline: 5, period: 5, priority: 3, color: '#f59e0b' },
         ]);
         setAlgo('RMS');
         setSimDuration(20);
      }
   };

   const runSim = () => {
      playRun();
      const res = solveRTOS(algo, tasks, simDuration, overhead);
      setResult(res);
      if (res.deadlineMisses.length > 0) setTimeout(playError, 300);
      else setTimeout(playSuccess, 300);
   };

   const addTask = () => {
      playClick();
      const id = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1;
      setTasks([...tasks, { id, name: `T${id}`, arrivalTime: 0, burstTime: 1, deadline: 5, period: 5, priority: 1, color: generateColor(id - 1) }]);
   };

   const updateTask = (id: number, field: keyof Task, val: number) => {
      setTasks(tasks.map(t => t.id === id ? { ...t, [field]: val } : t));
   };
   const removeTask = (id: number) => {
      playClick();
      setTasks(tasks.filter(t => t.id !== id));
   };

   return (
      <Layout>
         <div className="max-w-6xl mx-auto pb-20">

            {/* Header */}
            <div className="mb-8 border-b border-zinc-800 pb-6">
               <h1 className="text-3xl font-bold text-white tracking-tight">RTOS Verification Engine</h1>
               <p className="text-zinc-400 mt-1">Simulate Rate Monotonic & EDF scheduling with strict periodicity rules.</p>
            </div>

            {/* Global Settings Grid */}
            <div className="grid grid-cols-12 gap-6 mb-8">
               {/* Left: Controls */}
               <div className="col-span-12 md:col-span-4 bg-[#09090b] border border-zinc-800 rounded-xl p-5">
                  <div className="flex items-center gap-2 text-blue-400 font-bold uppercase text-xs tracking-wider mb-4">
                     <Layers size={14} /> Algorithm Selection
                  </div>
                  <div className="space-y-6">
                     <div>
                        <label className="text-[10px] uppercase font-bold text-zinc-500 mb-1 block">Algorithm</label>
                        <select value={algo} onChange={(e) => setAlgo(e.target.value as any)} className="w-full bg-black border border-zinc-800 text-white text-sm rounded px-3 py-2 outline-none focus:border-blue-500">
                           <option value="RMS">RMS (Fixed Priority)</option>
                           <option value="EDF">EDF (Dynamic Priority)</option>
                           <option value="DM">DM (Deadline Monotonic)</option>
                        </select>
                     </div>

                     <div className="pt-3 border-t border-zinc-800">
                        <label className="text-[10px] uppercase font-bold text-zinc-500 mb-2 block">Scenarios</label>
                        <div className="grid grid-cols-2 gap-2">
                           <button onClick={() => loadScenario('ALL_MET')} className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs text-zinc-300 py-2 rounded transition-colors">All Deadlines Met</button>
                           <button onClick={() => loadScenario('MISS')} className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs text-zinc-300 py-2 rounded transition-colors">Deadline Miss</button>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Right: Task Table */}
               <div className="col-span-12 md:col-span-8 bg-[#09090b] border border-zinc-800 rounded-xl p-5 flex flex-col">
                  <div className="flex justify-between items-center mb-4">
                     <div className="flex items-center gap-2 text-purple-400 font-bold uppercase text-xs tracking-wider">
                        <Cpu size={14} /> Task Set
                     </div>
                     <button onClick={addTask} className="text-xs bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 px-3 py-1.5 rounded flex items-center gap-1 transition-colors">
                        <Plus size={14} /> Add Task
                     </button>
                  </div>

                  <div className="overflow-x-auto flex-1">
                     <table className="w-full text-left border-collapse">
                        <thead>
                           <tr className="text-[10px] uppercase text-zinc-500 border-b border-zinc-800">
                              <th className="pb-2 pl-2 w-16">Task</th>
                              <th className="pb-2 text-center">Arrival</th>
                              <th className="pb-2 text-center">Burst (C)</th>
                              <th className="pb-2 text-center">Deadline (D)</th>
                              <th className="pb-2 text-center text-blue-400">Period (P)</th>
                              <th className="pb-2 text-right pr-2">Action</th>
                           </tr>
                        </thead>
                        <tbody className="text-sm">
                           {tasks.map(task => (
                              <tr key={task.id} className="border-b border-zinc-900/50 last:border-0 group hover:bg-zinc-900/30">
                                 <td className="py-2 pl-2">
                                    <div className="flex items-center gap-2">
                                       <div className="w-2 h-2 rounded-full" style={{ backgroundColor: task.color }}></div>
                                       <input value={task.name} onChange={e => updateTask(task.id, 'name', e.target.value as any)} className="bg-transparent text-white font-bold w-full outline-none" />
                                    </div>
                                 </td>
                                 <td className="py-2"><input type="number" value={task.arrivalTime} onChange={e => updateTask(task.id, 'arrivalTime', +e.target.value)} className="w-full bg-black/50 border border-zinc-800 rounded px-1 py-1 text-center outline-none focus:border-blue-500" /></td>
                                 <td className="py-2"><input type="number" value={task.burstTime} onChange={e => updateTask(task.id, 'burstTime', +e.target.value)} className="w-full bg-black/50 border border-zinc-800 rounded px-1 py-1 text-center outline-none focus:border-blue-500" /></td>
                                 <td className="py-2"><input type="number" value={task.deadline} onChange={e => updateTask(task.id, 'deadline', +e.target.value)} className="w-full bg-black/50 border border-zinc-800 rounded px-1 py-1 text-center outline-none focus:border-blue-500" /></td>
                                 <td className="py-2"><input type="number" value={task.period} onChange={e => updateTask(task.id, 'period', +e.target.value)} className="w-full bg-black/50 border border-zinc-800 rounded px-1 py-1 text-center outline-none focus:border-blue-500 placeholder-zinc-700" placeholder="0" /></td>
                                 <td className="py-2 text-right pr-2">
                                    <button onClick={() => removeTask(task.id)} className="text-zinc-600 hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
                                 </td>
                              </tr>
                           ))}
                        </tbody>
                     </table>
                     <p className="text-[10px] text-zinc-600 mt-2">* Set Period (P) to 0 for single-instance tasks.</p>
                  </div>

                  <div className="mt-4 pt-4 border-t border-zinc-800 text-right">
                     <button onClick={runSim} className="btn-primary h-9 px-6 text-sm shadow-glow-sm inline-flex items-center gap-2">
                        <Play size={14} fill="currentColor" /> Run Verification
                     </button>
                  </div>
               </div>
            </div>

            {/* RESULTS SECTION */}
            {result && (
               <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">

                  {/* Stats Cards */}
                  <div className="grid grid-cols-4 gap-4 mb-6">
                     <div className="bg-[#09090b] border border-zinc-800 p-4 rounded-xl">
                        <div className="text-[10px] font-bold text-zinc-500 uppercase mb-1 flex items-center gap-2"><Cpu size={12} /> Utilization</div>
                        <div className="text-2xl font-bold text-blue-500 font-mono">{result.utilization.toFixed(1)}%</div>
                     </div>
                     <div className="bg-[#09090b] border border-zinc-800 p-4 rounded-xl">
                        <div className="text-[10px] font-bold text-zinc-500 uppercase mb-1 flex items-center gap-2"><Clock size={12} /> Duration</div>
                        <div className="text-2xl font-bold text-white font-mono">{simDuration} ms</div>
                     </div>
                     <div className="bg-[#09090b] border border-zinc-800 p-4 rounded-xl">
                        <div className="text-[10px] font-bold text-zinc-500 uppercase mb-1 flex items-center gap-2"><AlertTriangle size={12} /> Job Misses</div>
                        <div className={`text-2xl font-bold font-mono ${result.deadlineMisses.length > 0 ? 'text-red-500' : 'text-emerald-500'}`}>
                           {result.tasks.reduce((acc, t) => acc + t.missedJobs, 0)}
                        </div>
                     </div>
                     <div className="bg-[#09090b] border border-zinc-800 p-4 rounded-xl">
                        <div className="text-[10px] font-bold text-zinc-500 uppercase mb-1 flex items-center gap-2"><CheckCircle2 size={12} /> Efficiency</div>
                        <div className="text-2xl font-bold text-white font-mono">
                           {((1 - (result.deadlineMisses.length / (result.timeline.filter(t => t.taskId && t.taskId > 0).length || 1))) * 100).toFixed(0)}%
                        </div>
                     </div>
                  </div>

                  {/* Gantt Chart */}
                  <div className="mb-8">
                     <GanttChart timeline={result.timeline} />
                  </div>

                  {/* Detailed Job Stats Table */}
                  <div className="bg-[#09090b] border border-zinc-800 rounded-xl p-6">
                     <div className="flex items-center gap-2 mb-4">
                        <Info size={14} className="text-zinc-500" />
                        <h3 className="text-sm font-bold text-white">Job Execution Report</h3>
                     </div>
                     <div className="overflow-x-auto">
                        <table className="w-full text-left">
                           <thead>
                              <tr className="text-[10px] uppercase text-zinc-500 border-b border-zinc-800">
                                 <th className="pb-3 pl-2">Task Name</th>
                                 <th className="pb-3 text-center">First Start</th>
                                 <th className="pb-3 text-center">Total Jobs</th>
                                 <th className="pb-3 text-center text-red-400">Missed Jobs</th>
                                 <th className="pb-3 text-right pr-2">Reliability</th>
                              </tr>
                           </thead>
                           <tbody className="text-sm">
                              {result.tasks.map(t => (
                                 <tr key={t.id} className="border-b border-zinc-800/50 last:border-0">
                                    <td className="py-3 pl-2 font-bold text-white flex items-center gap-2">
                                       <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: t.color }}></div>
                                       {t.name}
                                    </td>
                                    <td className="py-3 text-center text-zinc-400 font-mono">{t.firstStartTime}</td>
                                    <td className="py-3 text-center text-white font-mono font-bold">{t.totalJobs}</td>
                                    <td className="py-3 text-center text-red-400 font-mono font-bold">{t.missedJobs}</td>
                                    <td className="py-3 text-right pr-2">
                                       <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold border ${t.missedJobs > 0
                                             ? 'bg-red-500/10 text-red-500 border-red-500/20'
                                             : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                                          }`}>
                                          {t.reliability}
                                       </span>
                                    </td>
                                 </tr>
                              ))}
                           </tbody>
                        </table>
                     </div>
                  </div>
               </div>
            )}

         </div>
      </Layout>
   );
};

export default RtosSimulator;