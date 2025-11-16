import { useState } from "react";
import { Plus, Trash2, PlayCircle } from "lucide-react";

export default function JobInputForm({ onSimulate }) {
  const [jobs, setJobs] = useState([]);
  const [currentJob, setCurrentJob] = useState({
    name: "",
    operations: [{ machineId: "", processingTime: "" }],
    priority: 1,
  });

  const addOperation = () => {
    setCurrentJob({
      ...currentJob,
      operations: [
        ...currentJob.operations,
        { machineId: "", processingTime: "" },
      ],
    });
  };

  const removeOperation = (index) => {
    const newOperations = currentJob.operations.filter((_, i) => i !== index);
    setCurrentJob({ ...currentJob, operations: newOperations });
  };

  const updateOperation = (index, field, value) => {
    const newOperations = [...currentJob.operations];
    newOperations[index][field] =
      field === "processingTime" ? parseInt(value) || "" : value;
    setCurrentJob({ ...currentJob, operations: newOperations });
  };

  const addJob = () => {
    if (
      !currentJob.name ||
      currentJob.operations.some((op) => !op.machineId || !op.processingTime)
    ) {
      alert("Please fill in all job details");
      return;
    }

    const newJob = {
      id: `J${jobs.length + 1}`,
      name: currentJob.name,
      operations: currentJob.operations.map((op) => ({
        machineId: op.machineId,
        processingTime: parseInt(op.processingTime),
      })),
      priority: parseInt(currentJob.priority) || 1,
    };

    setJobs([...jobs, newJob]);
    setCurrentJob({
      name: "",
      operations: [{ machineId: "", processingTime: "" }],
      priority: 1,
    });
  };

  const removeJob = (jobId) => {
    setJobs(jobs.filter((job) => job.id !== jobId));
  };

  const handleSimulate = (algorithm) => {
    if (jobs.length === 0) {
      alert("Please add at least one job");
      return;
    }
    onSimulate(jobs, algorithm);
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Current Job Input */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Add New Job</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Job Name
            </label>
            <input
              type="text"
              value={currentJob.name}
              onChange={(e) =>
                setCurrentJob({ ...currentJob, name: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="e.g., Job A"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Priority (1 = highest)
            </label>
            <input
              type="number"
              min="1"
              value={currentJob.priority}
              onChange={(e) =>
                setCurrentJob({ ...currentJob, priority: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Operations */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700">
            Operations
          </label>

          {currentJob.operations.map((operation, index) => (
            <div key={index} className="flex gap-3 items-center">
              <div className="flex-1">
                <input
                  type="text"
                  value={operation.machineId}
                  onChange={(e) =>
                    updateOperation(index, "machineId", e.target.value)
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Machine ID (e.g., M1)"
                />
              </div>

              <div className="flex-1">
                <input
                  type="number"
                  min="1"
                  value={operation.processingTime}
                  onChange={(e) =>
                    updateOperation(index, "processingTime", e.target.value)
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Processing Time"
                />
              </div>

              {currentJob.operations.length > 1 && (
                <button
                  onClick={() => removeOperation(index)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              )}
            </div>
          ))}

          <button
            onClick={addOperation}
            className="flex items-center gap-2 px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
          >
            <Plus className="w-4 h-4" />
            Add Operation
          </button>
        </div>

        <button
          onClick={addJob}
          className="mt-4 w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-medium"
        >
          Add Job to Queue
        </button>
      </div>

      {/* Jobs List */}
      {jobs.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Job Queue ({jobs.length} jobs)
          </h2>

          <div className="space-y-3">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="flex justify-between items-center p-4 bg-gray-50 rounded-lg"
              >
                <div>
                  <h3 className="font-semibold text-gray-800">
                    {job.id}: {job.name}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {job.operations.length} operations | Priority:{" "}
                    {job.priority}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {job.operations.map((op, idx) => (
                      <span
                        key={idx}
                        className="inline-block px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs"
                      >
                        {op.machineId}: {op.processingTime}min
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => removeJob(job.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>

          {/* Algorithm Selection & Simulate */}
          <div className="mt-6 space-y-3">
            <h3 className="text-lg font-semibold text-gray-800">
              Select Scheduling Algorithm
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <button
                onClick={() => handleSimulate("fcfs")}
                className="flex items-center justify-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition font-medium"
              >
                <PlayCircle className="w-5 h-5" />
                FCFS
              </button>

              <button
                onClick={() => handleSimulate("sjf")}
                className="flex items-center justify-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition font-medium"
              >
                <PlayCircle className="w-5 h-5" />
                SJF
              </button>

              <button
                onClick={() => handleSimulate("priority")}
                className="flex items-center justify-center gap-2 bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition font-medium"
              >
                <PlayCircle className="w-5 h-5" />
                Priority
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
