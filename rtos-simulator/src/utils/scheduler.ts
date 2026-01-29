import { Task, SimulationResult, ScheduleStep } from './types';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4'];
export const generateColor = (index: number) => COLORS[index % COLORS.length];

const optimizeTimeline = (timeline: ScheduleStep[]) => {
  if (timeline.length === 0) return [];
  const merged: ScheduleStep[] = [];
  let curr = { ...timeline[0] };
  for (let i = 1; i < timeline.length; i++) {
    // Merge if same task AND same "lateness" status
    if (timeline[i].taskId === curr.taskId && 
        timeline[i].taskName === curr.taskName && 
        timeline[i].isLate === curr.isLate) {
      curr.endTime = timeline[i].endTime;
    } else {
      merged.push(curr);
      curr = { ...timeline[i] };
    }
  }
  merged.push(curr);
  return merged;
};

// ==========================================
// 1. RTOS SCHEDULER (UNTOUCHED - STRICT)
// ==========================================
export const solveRTOS = (
  algorithm: 'RMS' | 'EDF' | 'FIXED' | 'DM',
  inputTasks: Task[],
  timeLimit: number = 20,
  contextSwitchOverhead: number = 0
): SimulationResult => {
  let currentTime = 0;
  const timeline: ScheduleStep[] = [];
  const missedDeadlines: number[] = [];
  let lastTaskId: number | null = null; 

  const taskStats = new Map<number, { totalJobs: number; missedJobs: number; firstStartTime: number | null; }>();
  inputTasks.forEach(t => taskStats.set(t.id, { totalJobs: 0, missedJobs: 0, firstStartTime: null }));

  let instances: any[] = [];
  function createInstance(task: Task, t: number) {
    return {
      ...task,
      instanceId: `${task.id}_${t}`,
      releaseTime: t,
      absoluteDeadline: t + task.deadline,
      remainingTime: task.burstTime,
      isComplete: false,
      rmsScore: task.period || task.deadline,
      hasMissed: false
    };
  }

  inputTasks.forEach(task => {
    const period = task.period > 0 ? task.period : timeLimit + 1;
    for (let t = task.arrivalTime; t < timeLimit; t += period) {
      instances.push(createInstance(task, t));
      taskStats.get(task.id)!.totalJobs++;
    }
  });

  while (currentTime < timeLimit) {
    const readyQueue = instances.filter(t => t.releaseTime <= currentTime && !t.isComplete);

    readyQueue.forEach(inst => {
      if (currentTime >= inst.absoluteDeadline && !inst.isComplete) {
         if (!inst.hasMissed) {
             inst.hasMissed = true;
             taskStats.get(inst.id)!.missedJobs++;
             if (!missedDeadlines.includes(inst.id)) missedDeadlines.push(inst.id);
         }
      }
    });

    if (readyQueue.length === 0) {
      timeline.push({ startTime: currentTime, endTime: currentTime + 1, taskId: null, taskName: 'Idle', color: '#27272a', isLate: false });
      currentTime++;
      lastTaskId = null;
      continue;
    }

    readyQueue.sort((a, b) => {
      if (algorithm === 'RMS') return (a.rmsScore - b.rmsScore) || (a.id - b.id);
      if (algorithm === 'EDF') return (a.absoluteDeadline - b.absoluteDeadline) || (a.id - b.id);
      if (algorithm === 'DM') return (a.deadline - b.deadline) || (a.id - b.id);
      return (a.priority - b.priority);
    });

    const selected = readyQueue[0];

    if (lastTaskId !== null && lastTaskId !== selected.id && contextSwitchOverhead > 0) {
      for(let i=0; i<contextSwitchOverhead; i++) {
        if (currentTime >= timeLimit) break;
        timeline.push({ startTime: currentTime, endTime: currentTime + 1, taskId: -1, taskName: 'CS', color: '#52525b', isLate: false });
        currentTime++;
      }
      lastTaskId = selected.id;
      if (currentTime >= timeLimit) break;
    }

    const stats = taskStats.get(selected.id)!;
    if (stats.firstStartTime === null) stats.firstStartTime = currentTime;
    const isExecutionLate = currentTime >= selected.absoluteDeadline;

    timeline.push({ 
      startTime: currentTime, endTime: currentTime + 1, 
      taskId: selected.id, taskName: selected.name, color: selected.color, isLate: isExecutionLate 
    });

    selected.remainingTime--;
    currentTime++;
    lastTaskId = selected.id;

    if (selected.remainingTime === 0) selected.isComplete = true;
  }

  const activeTime = timeline.reduce((acc, step) => (step.taskId !== null && step.taskId !== -1) ? acc + (step.endTime - step.startTime) : acc, 0);
  
  const tasksOutput = inputTasks.map(t => {
      const s = taskStats.get(t.id)!;
      const rel = s.totalJobs > 0 ? ((s.totalJobs - s.missedJobs) / s.totalJobs) * 100 : 0;
      return {
          ...t,
          firstStartTime: s.firstStartTime ?? '-',
          totalJobs: s.totalJobs,
          missedJobs: s.missedJobs,
          reliability: s.totalJobs > 0 ? `${rel.toFixed(0)}%` : 'N/A'
      };
  });

  return {
    timeline: optimizeTimeline(timeline),
    deadlineMisses: missedDeadlines,
    avgWaitingTime: 0,
    avgTurnaroundTime: 0,
    utilization: Math.min(100, (activeTime / timeLimit) * 100),
    tasks: tasksOutput 
  };
};

// ==========================================
// 2. PROCESS SCHEDULER (STRICT PREEMPTIVE PRIORITY)
// ==========================================
export const solveGeneral = (
  algorithm: 'FCFS' | 'SJF' | 'SRTF' | 'RR' | 'PRIORITY',
  inputTasks: Task[],
  quantum: number = 2
): SimulationResult => {
  let currentTime = 0;
  let completedCount = 0;
  const timeline: ScheduleStep[] = [];
  
  // Initialize Process State
  let processes = inputTasks.map(t => ({
    ...t,
    remainingTime: t.burstTime,
    finishTime: 0,
    firstStartTime: -1, 
    isComplete: false,
    waitingTime: 0
  }));

  const totalProcesses = processes.length;
  let rrQueue: typeof processes = []; 
  const MAX_TIME = 2000; 

  // --- ROUND ROBIN ---
  if (algorithm === 'RR') {
      processes.filter(p => p.arrivalTime === 0).forEach(p => rrQueue.push(p));

      while (completedCount < totalProcesses && currentTime < MAX_TIME) {
          if (rrQueue.length === 0) {
              const pending = processes.filter(p => !p.isComplete && p.arrivalTime > currentTime);
              if (pending.length === 0) break;
              
              timeline.push({ startTime: currentTime, endTime: currentTime + 1, taskId: null, taskName: 'Idle', color: '#27272a', isLate: false });
              currentTime++;
              processes.filter(p => p.arrivalTime === currentTime).forEach(p => rrQueue.push(p));
              continue;
          }

          const current = rrQueue.shift()!;
          if (current.firstStartTime === -1) current.firstStartTime = currentTime;

          const runTime = Math.min(quantum, current.remainingTime);
          
          timeline.push({
              startTime: currentTime, endTime: currentTime + runTime,
              taskId: current.id, taskName: current.name, color: current.color, isLate: false
          });

          for (let t = 1; t <= runTime; t++) {
              const checkTime = currentTime + t;
              processes.filter(p => p.arrivalTime === checkTime).forEach(p => rrQueue.push(p));
          }

          currentTime += runTime;
          current.remainingTime -= runTime;

          if (current.remainingTime > 0) rrQueue.push(current);
          else {
              current.isComplete = true;
              current.finishTime = currentTime;
              completedCount++;
          }
      }
  } 
  
  // --- FCFS, SJF, SRTF, PRIORITY (PREEMPTIVE) ---
  else {
      while (completedCount < totalProcesses && currentTime < MAX_TIME) {
          
          // 1. Identify Ready Queue
          const ready = processes.filter(p => p.arrivalTime <= currentTime && !p.isComplete);

          if (ready.length === 0) {
              timeline.push({ startTime: currentTime, endTime: currentTime + 1, taskId: null, taskName: 'Idle', color: '#27272a', isLate: false });
              currentTime++;
              continue;
          }

          let selected: typeof processes[0];

          // 2. SELECTION LOGIC
          if (algorithm === 'PRIORITY') {
              // PREEMPTIVE PRIORITY LOGIC (Strict Rules)
              // 1. Lower Number = Higher Priority
              // 2. Tie-Break = Arrival Time (FCFS)
              ready.sort((a, b) => {
                  if (a.priority !== b.priority) return a.priority - b.priority; // Ascending Order (Lower first)
                  if (a.arrivalTime !== b.arrivalTime) return a.arrivalTime - b.arrivalTime; // Earlier Arrival first
                  return a.id - b.id; // Stability
              });
              selected = ready[0];
          }
          else if (algorithm === 'SRTF') {
              // PREEMPTIVE SJF
              ready.sort((a, b) => {
                  if (a.remainingTime !== b.remainingTime) return a.remainingTime - b.remainingTime;
                  if (a.arrivalTime !== b.arrivalTime) return a.arrivalTime - b.arrivalTime;
                  return a.id - b.id;
              });
              selected = ready[0];
          }
          else if (algorithm === 'SJF') {
              // NON-PREEMPTIVE SJF
              ready.sort((a, b) => {
                  if (a.burstTime !== b.burstTime) return a.burstTime - b.burstTime;
                  if (a.arrivalTime !== b.arrivalTime) return a.arrivalTime - b.arrivalTime;
                  return a.id - b.id;
              });
              selected = ready[0];
          }
          else {
              // FCFS
              ready.sort((a, b) => {
                  if (a.arrivalTime !== b.arrivalTime) return a.arrivalTime - b.arrivalTime;
                  return a.id - b.id;
              });
              selected = ready[0];
          }

          // 3. EXECUTION LOGIC
          if (selected.firstStartTime === -1) selected.firstStartTime = currentTime;

          // Determine Execution Step
          // Priority and SRTF are Preemptive -> Check every 1 unit
          // FCFS and SJF are Non-Preemptive -> Run to completion
          let runTime = 1;
          const isPreemptive = algorithm === 'SRTF' || algorithm === 'PRIORITY';

          if (!isPreemptive) {
              runTime = selected.remainingTime;
          }

          timeline.push({
              startTime: currentTime,
              endTime: currentTime + runTime,
              taskId: selected.id,
              taskName: selected.name,
              color: selected.color,
              isLate: false
          });

          selected.remainingTime -= runTime;
          currentTime += runTime;

          if (selected.remainingTime === 0) {
              selected.isComplete = true;
              selected.finishTime = currentTime;
              completedCount++;
          }
      }
  }

  // 4. METRICS
  let totalTurnaround = 0;
  let totalWait = 0;

  const metricsTasks = processes.map(p => {
      const turnaround = p.finishTime - p.arrivalTime;
      const waiting = turnaround - p.burstTime;
      const response = p.firstStartTime - p.arrivalTime;

      totalTurnaround += turnaround;
      totalWait += waiting;

      return {
          ...p,
          turnaround,
          waiting,
          response,
          missedJobs: 0,
          totalJobs: 1,
          reliability: '100%'
      };
  });

  return {
    timeline: optimizeTimeline(timeline),
    deadlineMisses: [], 
    avgTurnaroundTime: totalProcesses > 0 ? totalTurnaround / totalProcesses : 0,
    avgWaitingTime: totalProcesses > 0 ? totalWait / totalProcesses : 0,
    utilization: 100,
    tasks: metricsTasks
  };
};