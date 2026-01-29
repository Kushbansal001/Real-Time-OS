
import Layout from '../components/Layout';
import { BarChart2, Activity, Zap, Timer } from 'lucide-react';

const Metrics = () => {
  return (
    <Layout>
      <div className="max-w-6xl mx-auto pb-20">
        <div className="mb-8 border-b border-zinc-800 pb-6">
          <h1 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
            <BarChart2 className="text-blue-500" /> Metrics Analysis
          </h1>
          <p className="text-zinc-400 mt-2">
            Performance metrics overview.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#09090b] border border-zinc-800 p-6 rounded-xl">
            <div className="flex items-center gap-3 mb-2 text-emerald-400 font-bold uppercase text-xs tracking-wider">
              <Activity size={16} /> Throughput
            </div>
            <p className="text-3xl font-mono text-white font-bold">High</p>
          </div>

          <div className="bg-[#09090b] border border-zinc-800 p-6 rounded-xl">
            <div className="flex items-center gap-3 mb-2 text-blue-400 font-bold uppercase text-xs tracking-wider">
              <Timer size={16} /> Latency
            </div>
            <p className="text-3xl font-mono text-white font-bold">Low</p>
          </div>

          <div className="bg-[#09090b] border border-zinc-800 p-6 rounded-xl">
            <div className="flex items-center gap-3 mb-2 text-purple-400 font-bold uppercase text-xs tracking-wider">
              <Zap size={16} /> Efficiency
            </div>
            <p className="text-3xl font-mono text-white font-bold">Optimal</p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Metrics;