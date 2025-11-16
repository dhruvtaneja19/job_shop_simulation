import { useMemo } from "react";

export default function GanttChart({ schedule }) {
  const chartData = useMemo(() => {
    if (!schedule || schedule.length === 0) return null;

    // Get unique machines
    const machines = [...new Set(schedule.map((s) => s.machineId))].sort();

    // Calculate max time for chart width
    const maxTime = Math.max(...schedule.map((s) => s.endTime));

    // Color palette for different jobs
    const jobColors = {
      J1: "#3b82f6", // blue
      J2: "#10b981", // green
      J3: "#f59e0b", // amber
      J4: "#ef4444", // red
      J5: "#8b5cf6", // purple
      J6: "#ec4899", // pink
      J7: "#14b8a6", // teal
      J8: "#f97316", // orange
    };

    // Organize schedule by machine
    const machineSchedules = machines.map((machineId) => ({
      machineId,
      tasks: schedule.filter((s) => s.machineId === machineId),
    }));

    return {
      machines,
      machineSchedules,
      maxTime,
      jobColors,
    };
  }, [schedule]);

  if (!chartData) {
    return (
      <div className="max-w-6xl mx-auto p-6">
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <p className="text-gray-500 text-lg">
            No schedule to display. Please add jobs and run a simulation.
          </p>
        </div>
      </div>
    );
  }

  const { machines, machineSchedules, maxTime, jobColors } = chartData;
  const pixelsPerTimeUnit = 800 / maxTime; // Chart width in pixels

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Gantt Chart</h2>

        {/* Legend */}
        <div className="mb-6 flex flex-wrap gap-4">
          {Object.entries(jobColors).map(([jobId, color]) => (
            <div key={jobId} className="flex items-center gap-2">
              <div
                className="w-4 h-4 rounded"
                style={{ backgroundColor: color }}
              />
              <span className="text-sm text-gray-700">{jobId}</span>
            </div>
          ))}
        </div>

        {/* Gantt Chart */}
        <div className="overflow-x-auto">
          <div className="min-w-[900px]">
            {/* Time axis */}
            <div className="flex items-center mb-2">
              <div className="w-24 flex-shrink-0" />
              <div className="flex-1 relative h-8 border-b-2 border-gray-300">
                {Array.from({ length: Math.ceil(maxTime / 5) + 1 }).map(
                  (_, i) => {
                    const time = i * 5;
                    if (time > maxTime) return null;
                    return (
                      <div
                        key={i}
                        className="absolute text-xs text-gray-600"
                        style={{
                          left: `${(time / maxTime) * 100}%`,
                          transform: "translateX(-50%)",
                        }}
                      >
                        <div className="w-px h-2 bg-gray-300 mx-auto mb-1" />
                        {time}
                      </div>
                    );
                  }
                )}
              </div>
            </div>

            {/* Machine rows */}
            {machineSchedules.map(({ machineId, tasks }) => (
              <div key={machineId} className="flex items-center mb-2">
                {/* Machine label */}
                <div className="w-24 flex-shrink-0 pr-4">
                  <div className="bg-gray-100 rounded px-3 py-2 text-sm font-semibold text-gray-700 text-center">
                    {machineId}
                  </div>
                </div>

                {/* Timeline */}
                <div
                  className="flex-1 relative bg-gray-50 rounded"
                  style={{ height: "50px" }}
                >
                  {tasks.map((task, idx) => {
                    const leftPercent = (task.startTime / maxTime) * 100;
                    const widthPercent = (task.processingTime / maxTime) * 100;
                    const color = jobColors[task.jobId] || jobColors.J1;

                    return (
                      <div
                        key={idx}
                        className="absolute top-1 bottom-1 rounded shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
                        style={{
                          left: `${leftPercent}%`,
                          width: `${widthPercent}%`,
                          backgroundColor: color,
                        }}
                        title={`${task.jobName} (${task.startTime}-${task.endTime})`}
                      >
                        <div className="h-full flex items-center justify-center">
                          <span className="text-white font-semibold text-xs">
                            {task.jobId}
                          </span>
                        </div>

                        {/* Tooltip */}
                        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                          <div className="font-semibold">{task.jobName}</div>
                          <div>
                            Start: {task.startTime} | End: {task.endTime}
                          </div>
                          <div>Duration: {task.processingTime}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline Summary */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-900">
            <span className="font-semibold">Total Makespan:</span> {maxTime}{" "}
            time units
          </p>
          <p className="text-xs text-blue-700 mt-1">
            Hover over tasks to see detailed information
          </p>
        </div>
      </div>
    </div>
  );
}
