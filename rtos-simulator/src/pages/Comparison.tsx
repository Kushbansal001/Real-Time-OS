import Layout from '../components/Layout';
import { CheckCircle2, XCircle, Scale, Zap, Cpu, Activity, AlertTriangle } from 'lucide-react';

const Comparison = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <div className="mb-12 border-b border-zinc-800 pb-8">
        <h1 className="text-4xl font-extrabold text-white tracking-tight mb-2">
          System Analysis & Comparison
        </h1>
        <p className="text-zinc-400 max-w-2xl text-lg">
          A technical breakdown of Real-Time vs. General Purpose operating systems and the theoretical limits of scheduling algorithms.
        </p>
      </div>

      <div className="space-y-16">
        
        {/* SECTION 1: RTOS vs GPOS */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <Scale className="text-blue-500" size={28} />
            <h2 className="text-2xl font-bold text-white">RTOS vs. GPOS</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* RTOS Card */}
            <div className="card-glass p-8 border-t-4 border-t-blue-500 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Cpu size={100} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Real-Time OS (RTOS)</h3>
              <p className="text-zinc-400 text-sm mb-6">Optimized for predictability and deterministic timing.</p>
              
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <CheckCircle2 className="text-green-500 shrink-0" size={20} />
                  <div>
                    <span className="font-bold text-zinc-200 block">Deterministic</span>
                    <span className="text-xs text-zinc-500">Execution time is guaranteed and predictable.</span>
                  </div>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="text-green-500 shrink-0" size={20} />
                  <div>
                    <span className="font-bold text-zinc-200 block">Low Latency & Jitter</span>
                    <span className="text-xs text-zinc-500">Microsecond-level response times.</span>
                  </div>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="text-green-500 shrink-0" size={20} />
                  <div>
                    <span className="font-bold text-zinc-200 block">Preemptive Kernel</span>
                    <span className="text-xs text-zinc-500">High-priority tasks can interrupt kernel calls instantly.</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* GPOS Card */}
            <div className="card-glass p-8 border-t-4 border-t-purple-500 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Activity size={100} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">General Purpose OS (GPOS)</h3>
              <p className="text-zinc-400 text-sm mb-6">Optimized for high throughput and user fairness (e.g., Windows, Linux).</p>
              
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <CheckCircle2 className="text-purple-400 shrink-0" size={20} />
                  <div>
                    <span className="font-bold text-zinc-200 block">Throughput Oriented</span>
                    <span className="text-xs text-zinc-500">Focuses on completing average tasks per second.</span>
                  </div>
                </li>
                <li className="flex gap-3">
                  <XCircle className="text-red-500 shrink-0" size={20} />
                  <div>
                    <span className="font-bold text-zinc-200 block">Non-Deterministic</span>
                    <span className="text-xs text-zinc-500">Response time varies based on system load.</span>
                  </div>
                </li>
                <li className="flex gap-3">
                  <XCircle className="text-red-500 shrink-0" size={20} />
                  <div>
                    <span className="font-bold text-zinc-200 block">High Latency</span>
                    <span className="text-xs text-zinc-500">Not suitable for hard deadlines (e.g., airbags).</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 2: Algorithm Technical Battle */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <Zap className="text-yellow-500" size={28} />
            <h2 className="text-2xl font-bold text-white">Algorithm Showdown: RMS vs. EDF</h2>
          </div>

          <div className="card-glass overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-zinc-900/80 border-b border-zinc-800 text-zinc-400 text-xs uppercase tracking-wider">
                  <th className="p-4 font-bold">Feature</th>
                  <th className="p-4 font-bold text-blue-400">Rate Monotonic (RMS)</th>
                  <th className="p-4 font-bold text-purple-400">Earliest Deadline First (EDF)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800 text-sm">
                <tr className="hover:bg-zinc-900/30 transition-colors">
                  <td className="p-4 font-bold text-white">Priority Assignment</td>
                  <td className="p-4 text-zinc-300">Static (Fixed). Lower Period = Higher Priority.</td>
                  <td className="p-4 text-zinc-300">Dynamic. Closer Absolute Deadline = Higher Priority.</td>
                </tr>
                <tr className="hover:bg-zinc-900/30 transition-colors">
                  <td className="p-4 font-bold text-white">CPU Utilization Limit</td>
                  <td className="p-4 text-zinc-300">
                    <span className="text-red-400 font-bold">~69%</span> (Liu & Layland Bound)
                  </td>
                  <td className="p-4 text-zinc-300">
                    <span className="text-green-400 font-bold">100%</span> (Theoretical Maximum)
                  </td>
                </tr>
                <tr className="hover:bg-zinc-900/30 transition-colors">
                  <td className="p-4 font-bold text-white">Complexity</td>
                  <td className="p-4 text-zinc-300">Low. Priorities calculated once.</td>
                  <td className="p-4 text-zinc-300">High. Priorities recalculated on every task release.</td>
                </tr>
                <tr className="hover:bg-zinc-900/30 transition-colors">
                  <td className="p-4 font-bold text-white">Overload Behavior</td>
                  <td className="p-4 text-zinc-300">Predictable. Low priority tasks miss deadlines first.</td>
                  <td className="p-4 text-zinc-300">Unpredictable "Domino Effect". A single miss can cascade.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION 3: Real World Engineering Note */}
        <section className="bg-zinc-900/50 border border-yellow-500/20 rounded-xl p-6 flex gap-4 items-start">
          <div className="p-3 bg-yellow-500/10 rounded-lg text-yellow-500 shrink-0">
            <AlertTriangle size={24} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white mb-2">Engineering Case Study: Priority Inversion</h3>
            <p className="text-zinc-400 text-sm leading-relaxed mb-4">
              A critical failure mode in RTOS where a low-priority task holds a resource needed by a high-priority task, causing the high-priority task to wait indefinitely.
            </p>
            <div className="bg-black/40 p-4 rounded-lg border border-zinc-800">
              <p className="text-xs text-zinc-300">
                <strong className="text-white block mb-1">Famous Example: NASA Mars Pathfinder (1997)</strong>
                The spacecraft kept resetting because a low-priority meteorological task blocked a high-priority bus management task. NASA engineers patched the software remotely to enable <span className="text-blue-400">Priority Inheritance</span>, fixing the issue on Mars.
              </p>
            </div>
          </div>
        </section>

      </div>
    </Layout>
  );
};

export default Comparison;