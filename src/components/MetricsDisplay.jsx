import { BarChart3, Clock, Cpu, TrendingUp } from "lucide-react";

export default function MetricsDisplay({ metrics }) {
  if (!metrics) {
    return null;
  }

  const {
    makespan,
    machineUtilization,
    avgWaitingTime,
    totalJobs,
    totalMachines,
  } = metrics;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <BarChart3 className="w-6 h-6" />
          Performance Metrics
        </h2>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4">
            <div className="flex items-center gap-2 text-blue-600 mb-2">
              <Clock className="w-5 h-5" />
              <span className="text-sm font-medium">Makespan</span>
            </div>
            <p className="text-3xl font-bold text-blue-900">{makespan}</p>
            <p className="text-xs text-blue-600 mt-1">Total Time Units</p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4">
            <div className="flex items-center gap-2 text-green-600 mb-2">
              <TrendingUp className="w-5 h-5" />
              <span className="text-sm font-medium">Avg Wait Time</span>
            </div>
            <p className="text-3xl font-bold text-green-900">
              {avgWaitingTime}
            </p>
            <p className="text-xs text-green-600 mt-1">Time Units</p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4">
            <div className="flex items-center gap-2 text-purple-600 mb-2">
              <Cpu className="w-5 h-5" />
              <span className="text-sm font-medium">Total Jobs</span>
            </div>
            <p className="text-3xl font-bold text-purple-900">{totalJobs}</p>
            <p className="text-xs text-purple-600 mt-1">Jobs Scheduled</p>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-4">
            <div className="flex items-center gap-2 text-orange-600 mb-2">
              <Cpu className="w-5 h-5" />
              <span className="text-sm font-medium">Machines</span>
            </div>
            <p className="text-3xl font-bold text-orange-900">
              {totalMachines}
            </p>
            <p className="text-xs text-orange-600 mt-1">Machines Used</p>
          </div>
        </div>

        {/* Machine Utilization */}
        <div className="mt-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Machine Utilization
          </h3>

          <div className="space-y-3">
            {Object.entries(machineUtilization).map(
              ([machineId, utilization]) => (
                <div key={machineId} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700">
                      {machineId}
                    </span>
                    <span className="text-sm font-semibold text-gray-900">
                      {utilization}%
                    </span>
                  </div>

                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        parseFloat(utilization) >= 80
                          ? "bg-green-500"
                          : parseFloat(utilization) >= 50
                          ? "bg-yellow-500"
                          : "bg-red-500"
                      }`}
                      style={{ width: `${utilization}%` }}
                    />
                  </div>
                </div>
              )
            )}
          </div>
        </div>

        {/* Summary Stats */}
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <h4 className="text-sm font-semibold text-gray-700 mb-2">Summary</h4>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-600">Total Processing Time:</span>
              <span className="ml-2 font-semibold text-gray-900">
                {makespan} units
              </span>
            </div>
            <div>
              <span className="text-gray-600">Avg Utilization:</span>
              <span className="ml-2 font-semibold text-gray-900">
                {(
                  Object.values(machineUtilization).reduce(
                    (sum, val) => sum + parseFloat(val),
                    0
                  ) / Object.keys(machineUtilization).length
                ).toFixed(2)}
                %
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
