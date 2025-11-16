// Scheduling algorithms for Job Shop Simulation

/**
 * FCFS (First Come First Serve) Scheduling Algorithm
 * @param {Array} jobs - Array of job objects with operations
 * @returns {Object} - Scheduling result with timeline and metrics
 */
export function fcfsScheduler(jobs) {
  const machineTimeline = {}; // Track when each machine becomes available
  const schedule = [];
  const jobCompletionTimes = {};
  const jobStartTimes = {};

  jobs.forEach((job) => {
    let jobStartTime = 0;

    job.operations.forEach((operation, opIndex) => {
      const { machineId, processingTime } = operation;

      // Initialize machine timeline if not exists
      if (!machineTimeline[machineId]) {
        machineTimeline[machineId] = 0;
      }

      // Start time is the maximum of:
      // 1. When the previous operation in this job finishes
      // 2. When the machine becomes available
      const startTime = Math.max(jobStartTime, machineTimeline[machineId]);
      const endTime = startTime + processingTime;

      // Record the schedule
      schedule.push({
        jobId: job.id,
        jobName: job.name,
        operationIndex: opIndex,
        machineId,
        processingTime,
        startTime,
        endTime,
      });

      // Update machine availability
      machineTimeline[machineId] = endTime;

      // Update job start time for next operation
      jobStartTime = endTime;

      // Track job times
      if (!jobStartTimes[job.id]) {
        jobStartTimes[job.id] = startTime;
      }
      jobCompletionTimes[job.id] = endTime;
    });
  });

  return {
    schedule,
    jobCompletionTimes,
    jobStartTimes,
    machineTimeline,
  };
}

/**
 * SJF (Shortest Job First) Scheduling Algorithm
 * Schedules jobs based on their total processing time
 * @param {Array} jobs - Array of job objects with operations
 * @returns {Object} - Scheduling result with timeline and metrics
 */
export function sjfScheduler(jobs) {
  // Calculate total processing time for each job
  const jobsWithDuration = jobs.map((job) => ({
    ...job,
    totalDuration: job.operations.reduce(
      (sum, op) => sum + op.processingTime,
      0
    ),
  }));

  // Sort jobs by total duration (shortest first)
  const sortedJobs = [...jobsWithDuration].sort(
    (a, b) => a.totalDuration - b.totalDuration
  );

  // Use FCFS logic on sorted jobs
  return fcfsScheduler(sortedJobs);
}

/**
 * Priority Scheduling Algorithm
 * Schedules jobs based on priority (lower number = higher priority)
 * @param {Array} jobs - Array of job objects with operations
 * @returns {Object} - Scheduling result with timeline and metrics
 */
export function priorityScheduler(jobs) {
  // Sort jobs by priority (lower number = higher priority)
  const sortedJobs = [...jobs].sort((a, b) => {
    const priorityA = a.priority || 999;
    const priorityB = b.priority || 999;
    return priorityA - priorityB;
  });

  // Use FCFS logic on sorted jobs
  return fcfsScheduler(sortedJobs);
}

/**
 * Calculate performance metrics from schedule
 * @param {Object} scheduleResult - Result from scheduler
 * @param {Array} jobs - Original job array
 * @returns {Object} - Performance metrics
 */
export function calculateMetrics(scheduleResult, jobs) {
  const { schedule, jobCompletionTimes, jobStartTimes, machineTimeline } =
    scheduleResult;

  // Makespan: Maximum completion time across all jobs
  const makespan = Math.max(...Object.values(jobCompletionTimes));

  // Machine utilization
  const machines = Object.keys(machineTimeline);
  const machineUtilization = {};

  machines.forEach((machineId) => {
    const totalBusyTime = schedule
      .filter((s) => s.machineId === machineId)
      .reduce((sum, s) => sum + s.processingTime, 0);

    machineUtilization[machineId] = ((totalBusyTime / makespan) * 100).toFixed(
      2
    );
  });

  // Job waiting times (time between job start and completion - processing time)
  const jobWaitingTimes = {};
  jobs.forEach((job) => {
    const totalProcessingTime = job.operations.reduce(
      (sum, op) => sum + op.processingTime,
      0
    );
    const flowTime = jobCompletionTimes[job.id] - jobStartTimes[job.id];
    jobWaitingTimes[job.id] = flowTime - totalProcessingTime;
  });

  // Average waiting time
  const avgWaitingTime = (
    Object.values(jobWaitingTimes).reduce((sum, time) => sum + time, 0) /
    jobs.length
  ).toFixed(2);

  return {
    makespan,
    machineUtilization,
    jobWaitingTimes,
    avgWaitingTime,
    totalJobs: jobs.length,
    totalMachines: machines.length,
  };
}
