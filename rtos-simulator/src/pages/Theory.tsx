import Layout from '../components/Layout';

const Theory = () => {
  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-8 border-b border-gray-800 pb-4">Real-Time Operating Systems Theory</h1>
      
      <div className="space-y-8">
        <section className="bg-surface p-6 rounded-xl border border-gray-800">
          <h2 className="text-2xl font-semibold mb-4 text-primary">What is an RTOS?</h2>
          <p className="text-gray-300 leading-relaxed">
            A Real-Time Operating System (RTOS) is an operating system intended to serve real-time applications that process data as it comes in, typically without buffer delays. The key characteristic of an RTOS is the level of its consistency concerning the amount of time it takes to accept and complete an application's task.
          </p>
        </section>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-surface p-6 rounded-xl border border-gray-800">
            <h3 className="text-xl font-bold mb-3 text-red-400">Hard Real-Time</h3>
            <p className="text-sm text-gray-400">Missing a deadline is a total system failure. Examples: Airbag control, Pacemakers.</p>
          </div>
          <div className="bg-surface p-6 rounded-xl border border-gray-800">
            <h3 className="text-xl font-bold mb-3 text-yellow-400">Firm Real-Time</h3>
            <p className="text-sm text-gray-400">Infrequent deadline misses are tolerable, but quality degrades. The result is useless after deadline. Example: Video streaming.</p>
          </div>
          <div className="bg-surface p-6 rounded-xl border border-gray-800">
            <h3 className="text-xl font-bold mb-3 text-green-400">Soft Real-Time</h3>
            <p className="text-sm text-gray-400">Usefulness of result degrades after deadline, but system keeps working. Example: UI updates.</p>
          </div>
        </div>

        <section className="bg-surface p-6 rounded-xl border border-gray-800">
          <h2 className="text-2xl font-semibold mb-4 text-secondary">Key Concepts</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <ul className="space-y-4 text-gray-300">
              <li><strong className="text-white">Deadline:</strong> The time by which a task must complete.</li>
              <li><strong className="text-white">Period:</strong> The time interval between recurring task instances.</li>
              <li><strong className="text-white">WCET:</strong> Worst Case Execution Time - Max time a task takes to run.</li>
            </ul>
            <div className="bg-gray-900 p-4 rounded-lg font-mono text-sm text-gray-400">
              Task Structure:<br/>
              T(i) = (Arrival, Burst, Deadline, Priority)<br/><br/>
              Utilization U = Σ (Burst / Period)
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Theory;