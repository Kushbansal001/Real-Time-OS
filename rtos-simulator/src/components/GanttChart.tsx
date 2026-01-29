import { ScheduleStep } from '../utils/types';

interface GanttChartProps {
  timeline: ScheduleStep[];
}

const GanttChart = ({ timeline }: GanttChartProps) => {
  if (timeline.length === 0) return null;

  const totalDuration = timeline[timeline.length - 1].endTime;
  const tickCount = totalDuration > 20 ? 10 : totalDuration;
  const tickInterval = totalDuration / tickCount;
  const ticks = Array.from({ length: tickCount + 1 }, (_, i) => i * tickInterval);

  return (
    <div className="w-full bg-[#09090b] rounded-xl border border-zinc-800 p-6 relative select-none">
      <div className="relative w-full">
        {/* Y-Axis Label */}
        <div className="absolute -left-3 top-1/2 -translate-y-1/2 -rotate-90 text-[10px] text-zinc-500 font-bold tracking-wider">
          CPU
        </div>

        <div className="ml-4 mr-2 relative h-16 w-full">
          {/* Background Grid */}
          <div className="absolute inset-0 w-full h-full pointer-events-none">
            {ticks.map((t) => (
              <div key={t} className="absolute top-0 bottom-0 border-l border-dashed border-zinc-800" style={{ left: `${(t / totalDuration) * 100}%` }}>
                <span className="absolute -bottom-6 -translate-x-1/2 text-[10px] text-zinc-500 font-mono">
                  {Number.isInteger(t) ? t : t.toFixed(1)}
                </span>
              </div>
            ))}
          </div>

          {/* Timeline Bars */}
          <div className="absolute inset-0 w-full h-full rounded-lg overflow-hidden flex bg-zinc-900/50">
            {timeline.map((block, i) => {
              const startPct = (block.startTime / totalDuration) * 100;
              const widthPct = ((block.endTime - block.startTime) / totalDuration) * 100;
              const isIdle = block.taskId === null;
              const isOverhead = block.taskId === -1;

              return (
                <div
                  key={i}
                  style={{
                    left: `${startPct}%`,
                    width: `${widthPct}%`,
                    backgroundColor: isIdle ? 'transparent' : (isOverhead ? '#3f3f46' : block.color || '#555')
                  }}
                  className="absolute top-2 bottom-2 group flex items-center justify-center transition-all hover:brightness-110 hover:z-10"
                >
                  {/* Late Stripe Pattern */}
                  {block.isLate && (
                    <div className="absolute inset-0 w-full h-full"
                      style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 5px, rgba(0,0,0,0.3) 5px, rgba(0,0,0,0.3) 10px)' }}>
                    </div>
                  )}

                  {!isIdle && !isOverhead && widthPct > 3 && (
                    <span className="text-[10px] font-bold text-black/80 truncate px-1 relative z-10">
                      {block.taskName} {block.isLate && '!'}
                    </span>
                  )}

                  {/* Tooltip */}
                  <div className="hidden group-hover:block absolute bottom-full mb-2 z-20">
                    <div className="bg-zinc-800 text-white text-[10px] py-1 px-2 rounded border border-zinc-700 whitespace-nowrap shadow-xl">
                      {isIdle ? 'IDLE' : block.taskName} {block.isLate ? '(LATE)' : ''} ({block.startTime} - {block.endTime})
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-4 mt-10">
        {Array.from(new Set(timeline.filter(t => t.taskId && t.taskId > 0).map(t => JSON.stringify({ id: t.taskId, name: t.taskName, color: t.color })))).map(s => {
          const item = JSON.parse(s);
          return (
            <div key={item.id} className="flex items-center gap-2 text-[10px] text-zinc-400">
              <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: item.color }}></div>
              <span>{item.name}</span>
            </div>
          );
        })}
        {/* Late Legend */}
        {timeline.some(t => t.isLate) && (
          <div className="flex items-center gap-2 text-[10px] text-zinc-400">
            <div className="w-3 h-3 rounded-sm bg-zinc-500" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(0,0,0,0.5) 2px, rgba(0,0,0,0.5) 4px)' }}></div>
            <span>Late Execution</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default GanttChart;