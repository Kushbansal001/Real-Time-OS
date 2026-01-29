import { useState } from 'react';
import { Play, Plus, Trash2, Settings, Layers, BarChart3, Clock, ArrowRightLeft, Info } from 'lucide-react';
import Layout from '../components/Layout';
import GanttChart from '../components/GanttChart';
import { Task, SimulationResult } from '../utils/types';
import { solveGeneral, generateColor } from '../utils/scheduler';
import { useSound } from '../hooks/useSound';

const DEFAULT_PROCESSES: Task[] = [
   { id: 1, name: 'P1', arrivalTime: 0, burstTime: 5, deadline: 0, period: 0, priority: 1, color: '#3b82f6' },
   { id: 2, name: 'P2', arrivalTime: 1, burstTime: 3, deadline: 0, period: 0, priority: 2, color: '#10b981' },
   { id: 3, name: 'P3', arrivalTime: 2, burstTime: 2, deadline: 0, period: 0, priority: 3, color: '#f59e0b' },
];

const GeneralScheduler = () => {
   const [tasks, setTasks] = useState<Task[]>(DEFAULT_PROCESSES);
   const [algo, setAlgo] = useState<'FCFS' | 'SJF' | 'SRTF' | 'RR' | 'PRIORITY'>('FCFS');
   const [quantum, setQuantum] = useState(2);
   const [result, setResult] = useState<SimulationResult | null>(null);

   const { playClick, playRun, playSuccess } = useSound();

   const runSim = () => {
      playRun();
      const res = solveGeneral(algo, tasks, quantum);
      setResult(res);
      setTimeout(playSuccess, 300);
   };

   const addTask = () => {
      playClick();
      const id = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1;
      setTasks([...tasks, {
         id,
         name: `P${id}`,
         arrivalTime: 0,
         burstTime: 2,
         deadline: 0,
         period: 0,
         priority: 1,
         color: generateColor(id - 1)
      }]);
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
         <div className="max-w-5xl mx-auto pb-20">

            {/* Header */}
            <div className="mb-8 border-b border-zinc-800 pb-6">
               <h1 className="text-3xl font-bold text-white tracking-tight">Process Scheduler</h1>
               <p className="text-zinc-400 mt-1">Simulate general OS scheduling algorithms (FCFS, SJF, RR, Priority).</p>
            </div>

            {/* Global Settings Grid */}
            <div className="grid grid-cols-12 gap-6 mb-8">
               {/* Left: Controls */}
               <div className="col-span-12 md:col-span-4 bg-[#09090b] border border-zinc-800 rounded-xl p-5">
                  <div className="flex items-center gap-2 text-blue-400 font-bold uppercase text-xs tracking-wider mb-4">
                     <Settings size={14} /> Configuration
                  </div>
                  <div className="space-y-4">
                     <div>
                        <label className="text-[10px] uppercase font-bold text-zinc-500 mb-1 block">Algorithm</label>
                        <select value={algo} onChange={(e) => setAlgo(e.target.value as any)} className="w-full bg-black border border-zinc-800 text-white text-sm rounded px-3 py-2 outline-none focus:border-blue-500">
                           <option value="FCFS">First Come First Serve (FCFS)</option>
                           <option value="SJF">Shortest Job First (SJF)</option>
                           <option value="SRTF">Shortest Remaining Time (SRTF)</option>
                           <option value="RR">Round Robin (RR)</option>
                           <option value="PRIORITY">Priority Scheduling</option>
                        </select>
                     </div>

                     {algo === 'RR' && (
                        <div className="animate-in fade-in slide-in-from-top-2">
                           <label className="text-[10px] uppercase font-bold text-zinc-500 mb-1 block">Time Quantum</label>
                           <input type="number" value={quantum} onChange={e => setQuantum(+e.target.value)} className="w-full bg-black border border-zinc-800 text-white text-sm rounded px-3 py-2 outline-none focus:border-blue-500 text-center" />
                        </div>
                     )}

                     <div className="bg-zinc-900/50 rounded p-3 mt-4 border border-zinc-800">
                        <div className="flex gap-2 items-start">
                           <Info size={14} className="text-zinc-500 mt-0.5 shrink-0" />
                           <p className="text-[10px] text-zinc-400 leading-relaxed">
                              {algo === 'RR' ? 'Cyclic execution with fixed time slice. Preemptive.' :
                                 algo === 'FCFS' ? 'Executes strictly by arrival time. Non-preemptive.' :
                                    algo === 'SJF' ? 'Selects shortest burst time. Non-preemptive.' :
                                       algo === 'SRTF' ? 'Preempts if a new job has less remaining time.' :
                                          'Preemptive Scheduling. Lower number = Higher Priority. Ties broken by arrival time.'}
                           </p>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Right: Process Table */}
               <div className="col-span-12 md:col-span-8 bg-[#09090b] border border-zinc-800 rounded-xl p-5 flex flex-col">
                  <div className="flex justify-between items-center mb-4">
                     <div className="flex items-center gap-2 text-purple-400 font-bold uppercase text-xs tracking-wider">
                        <Layers size={14} /> Process Queue
                     </div>
                     <button onClick={addTask} className="text-xs bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 px-3 py-1.5 rounded flex items-center gap-1 transition-colors">
                        <Plus size={14} /> Add Process
                     </button>
                  </div>

                  <div className="overflow-x-auto flex-1">
                     <table className="w-full text-left border-collapse">
                        <thead>
                           <tr className="text-[10px] uppercase text-zinc-500 border-b border-zinc-800">
                              <th className="pb-2 pl-2 w-16">ID</th>
                              <th className="pb-2 text-center">Arrival Time</th>
                              <th className="pb-2 text-center">Burst Time</th>
                              <th className="pb-2 text-center">Priority</th>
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
                                 <td className="py-2"><input type="number" value={task.priority} onChange={e => updateTask(task.id, 'priority', +e.target.value)} className="w-full bg-black/50 border border-zinc-800 rounded px-1 py-1 text-center outline-none focus:border-blue-500" /></td>
                                 <td className="py-2 text-right pr-2">
                                    <button onClick={() => removeTask(task.id)} className="text-zinc-600 hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
                                 </td>
                              </tr>
                           ))}
                        </tbody>
                     </table>
                  </div>

                  <div className="mt-4 pt-4 border-t border-zinc-800 text-right">
                     <button onClick={runSim} className="btn-primary h-9 px-6 text-sm shadow-glow-sm inline-flex items-center gap-2">
                        <Play size={14} fill="currentColor" /> Run Scheduler
                     </button>
                  </div>
               </div>
            </div>

            {/* RESULTS SECTION */}
            {result && (
               <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">

                  {/* Metrics Cards */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                     <div className="bg-[#09090b] border border-zinc-800 p-4 rounded-xl">
                        <div className="text-[10px] font-bold text-zinc-500 uppercase mb-1 flex items-center gap-2"><ArrowRightLeft size={12} /> Avg Turnaround</div>
                        <div className="text-2xl font-bold text-blue-500 font-mono">{result.avgTurnaroundTime.toFixed(2)} ms</div>
                     </div>
                     <div className="bg-[#09090b] border border-zinc-800 p-4 rounded-xl">
                        <div className="text-[10px] font-bold text-zinc-500 uppercase mb-1 flex items-center gap-2"><Clock size={12} /> Avg Waiting</div>
                        <div className="text-2xl font-bold text-white font-mono">{result.avgWaitingTime.toFixed(2)} ms</div>
                     </div>
                     <div className="bg-[#09090b] border border-zinc-800 p-4 rounded-xl">
                        <div className="text-[10px] font-bold text-zinc-500 uppercase mb-1 flex items-center gap-2"><BarChart3 size={12} /> Throughput</div>
                        <div className="text-2xl font-bold text-white font-mono">{(tasks.length / (result.timeline[result.timeline.length - 1]?.endTime || 1)).toFixed(2)} /ms</div>
                     </div>
                  </div>

                  {/* Gantt Chart */}
                  <div className="mb-8">
                     <GanttChart timeline={result.timeline} />
                  </div>

                  {/* Detailed Metrics Table */}
                  <div className="bg-[#09090b] border border-zinc-800 rounded-xl p-6">
                     <div className="flex items-center gap-2 mb-4">
                        <Info size={14} className="text-zinc-500" />
                        <h3 className="text-sm font-bold text-white">Execution Metrics</h3>
                     </div>
                     <div className="overflow-x-auto">
                        <table className="w-full text-left">
                           <thead>
                              <tr className="text-[10px] uppercase text-zinc-500 border-b border-zinc-800">
                                 <th className="pb-3 pl-2">Process</th>
                                 <th className="pb-3 text-center">Arrival</th>
                                 <th className="pb-3 text-center">Burst</th>
                                 <th className="pb-3 text-center">Finish</th>
                                 <th className="pb-3 text-center">Turnaround</th>
                                 <th className="pb-3 text-center">Waiting</th>
                              </tr>
                           </thead>
                           <tbody className="text-sm">
                              {result.tasks.map(p => (
                                 <tr key={p.id} className="border-b border-zinc-800/50 last:border-0">
                                    <td className="py-3 pl-2 font-bold text-white flex items-center gap-2">
                                       <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: p.color }}></div>
                                       {p.name}
                                    </td>
                                    <td className="py-3 text-center text-zinc-400 font-mono">{p.arrivalTime}</td>
                                    <td className="py-3 text-center text-zinc-400 font-mono">{p.burstTime}</td>
                                    <td className="py-3 text-center text-white font-mono">{p.finishTime}</td>
                                    <td className="py-3 text-center text-blue-400 font-mono">{p.turnaround}</td>
                                    <td className="py-3 text-center text-zinc-400 font-mono">{p.waiting}</td>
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

export default GeneralScheduler;