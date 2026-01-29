export type Task = {
  id: number;
  name: string;
  arrivalTime: number;
  burstTime: number; 
  deadline: number; 
  period: number;   
  priority: number;
  color: string;
};

export type ScheduleStep = {
  startTime: number;
  endTime: number;
  taskId: number | null;
  taskName: string | null;
  color: string | null;
  isLate: boolean; 
};

export type SimulationResult = {
  timeline: ScheduleStep[];
  deadlineMisses: number[];
  avgWaitingTime: number;
  avgTurnaroundTime: number;
  utilization: number;
  tasks: any[];
};