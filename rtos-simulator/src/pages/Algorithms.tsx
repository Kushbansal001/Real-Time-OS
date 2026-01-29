
import Layout from '../components/Layout';
import { BookOpen, Cpu, Zap } from 'lucide-react';

const Algorithms = () => {
  return (
    <Layout>
      <div className="max-w-6xl mx-auto pb-20">

        {/* Header */}
        <div className="mb-12 border-b border-zinc-800 pb-6">
          <h1 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
            <BookOpen className="text-blue-500" /> Algorithm Library
          </h1>
          <p className="text-zinc-400 mt-2">
            Detailed reference for Real-Time and General Purpose scheduling algorithms.
          </p>
        </div>

        {/* SECTION 1: RTOS ALGORITHMS */}
        <div className="mb-16">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Zap className="text-yellow-500" size={20} /> RTOS Algorithms
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <AlgoCard
              title="Rate Monotonic Scheduling (RMS)"
              type="STATIC PRIORITY"
              desc="Assigns priorities based on task periods. Tasks with shorter periods receive higher priorities."
              pros="Optimal for static priorities, Easy to implement, Predictable."
              cons="Only works for fixed periods, CPU utilization bound is ~69%."
            />

            <AlgoCard
              title="Earliest Deadline First (EDF)"
              type="DYNAMIC PRIORITY"
              desc="Assigns priorities based on absolute deadlines. The task with the closest deadline gets the highest priority."
              pros="Optimal dynamic algorithm, Can achieve 100% CPU utilization."
              cons="Complex implementation, Unpredictable behavior during overload."
            />

          </div>
        </div>

        {/* SECTION 2: GENERAL OS ALGORITHMS */}
        <div>
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Cpu className="text-blue-500" size={20} /> General Process Scheduler Algorithms
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* FCFS */}
            <AlgoCard
              title="First Come First Serve (FCFS)"
              type="NON-PREEMPTIVE"
              desc="Executes processes strictly in the order of their arrival time. The simplest scheduling algorithm."
              pros="Simple to understand and implement, Fair in arrival order."
              cons="Suffers from Convoy Effect (short jobs wait for long jobs)."
            />

            {/* SJF */}
            <AlgoCard
              title="Shortest Job First (SJF)"
              type="NON-PREEMPTIVE"
              desc="Selects the waiting process with the smallest burst time (execution time). Runs to completion."
              pros="Optimal Average Waiting Time (for non-preemptive)."
              cons="Causes Starvation for long processes, Requires knowing burst time."
            />

            {/* SRTF */}
            <AlgoCard
              title="Shortest Remaining Time First (SRTF)"
              type="PREEMPTIVE"
              desc="Preemptive version of SJF. If a new process arrives with a shorter remaining time than current, it preempts."
              pros="Lowest possible Average Waiting Time."
              cons="High context switching overhead, potential Starvation."
            />

            {/* RR */}
            <AlgoCard
              title="Round Robin (RR)"
              type="PREEMPTIVE"
              desc="Cyclic execution using a fixed Time Quantum (Q). Processes are treated with equal priority in a circular queue."
              pros="Fair CPU sharing, Good response time for interactive systems."
              cons="Performance depends on Quantum size (Too small = overhead, Too large = FCFS)."
            />

            {/* PRIORITY */}
            <AlgoCard
              title="Priority Scheduling"
              type="PREEMPTIVE"
              desc="Selects process with the Lowest Priority Number (Lower # = Higher Priority). Preempts if higher priority arrives."
              pros="Ensures critical/urgent tasks run immediately."
              cons="Indefinite blocking (Starvation) of low-priority processes."
            />

          </div>
        </div>

      </div>
    </Layout>
  );
};

// Helper Component - Styles matched to previous version
const AlgoCard = ({ title, type, desc, pros, cons }: { title: string, type: string, desc: string, pros: string, cons: string }) => (
  <div className="bg-[#09090b] border border-zinc-800 rounded-xl p-6 hover:border-zinc-700 transition-colors group">
    <div className="flex justify-between items-start mb-4">
      {/* Title Blue */}
      <h3 className="text-lg font-bold text-blue-500">{title}</h3>
      {/* Badge style */}
      <span className="text-[10px] font-bold px-2 py-1 rounded border bg-zinc-900 text-zinc-400 border-zinc-700 uppercase tracking-wider">
        {type}
      </span>
    </div>

    <p className="text-sm text-zinc-400 mb-6 leading-relaxed">
      {desc}
    </p>

    <div className="grid grid-cols-1 gap-4">
      {/* Advantages Box - Green */}
      <div className="bg-emerald-900/10 border border-emerald-900/20 p-3 rounded-lg">
        <span className="text-xs font-bold text-emerald-500 block mb-1">Advantages</span>
        <p className="text-xs text-zinc-300">{pros}</p>
      </div>
      {/* Limitations Box - Red */}
      <div className="bg-red-900/10 border border-red-900/20 p-3 rounded-lg">
        <span className="text-xs font-bold text-red-500 block mb-1">Limitations</span>
        <p className="text-xs text-zinc-300">{cons}</p>
      </div>
    </div>
  </div>
);

export default Algorithms;