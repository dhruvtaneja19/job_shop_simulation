import { useState, useEffect } from "react";
import Navigation from "./components/Navigation";
import JobInputForm from "./components/JobInputForm";
import GanttChart from "./components/GanttChart";
import MetricsDisplay from "./components/MetricsDisplay";
import About from "./components/About";
import {
  fcfsScheduler,
  sjfScheduler,
  priorityScheduler,
  calculateMetrics,
} from "./utils/scheduler";
import { saveJobsToStorage, loadJobsFromStorage } from "./utils/storage";

function App() {
  const [activeTab, setActiveTab] = useState("input");
  const [schedule, setSchedule] = useState(null);
  const [metrics, setMetrics] = useState(null);
  const [algorithmUsed, setAlgorithmUsed] = useState("");

  // Load jobs from localStorage on mount
  useEffect(() => {
    const savedJobs = loadJobsFromStorage();
    if (savedJobs.length > 0) {
      console.log("Loaded jobs from localStorage:", savedJobs);
    }
  }, []);

  const handleSimulate = (jobs, algorithm) => {
    // Save jobs to localStorage
    saveJobsToStorage(jobs);

    let scheduleResult;

    switch (algorithm) {
      case "fcfs":
        scheduleResult = fcfsScheduler(jobs);
        setAlgorithmUsed("FCFS (First Come First Serve)");
        break;
      case "sjf":
        scheduleResult = sjfScheduler(jobs);
        setAlgorithmUsed("SJF (Shortest Job First)");
        break;
      case "priority":
        scheduleResult = priorityScheduler(jobs);
        setAlgorithmUsed("Priority Scheduling");
        break;
      default:
        scheduleResult = fcfsScheduler(jobs);
        setAlgorithmUsed("FCFS (First Come First Serve)");
    }

    const metricsResult = calculateMetrics(scheduleResult, jobs);

    setSchedule(scheduleResult.schedule);
    setMetrics(metricsResult);
    setActiveTab("simulation");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />

      {activeTab === "input" && <JobInputForm onSimulate={handleSimulate} />}

      {activeTab === "simulation" && (
        <div className="py-6 space-y-6">
          {algorithmUsed && (
            <div className="max-w-6xl mx-auto px-6">
              <div className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md">
                <p className="font-semibold">Algorithm: {algorithmUsed}</p>
              </div>
            </div>
          )}

          <GanttChart schedule={schedule} />
          <MetricsDisplay metrics={metrics} />

          {!schedule && (
            <div className="max-w-6xl mx-auto px-6">
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
                <p className="text-yellow-800">
                  <strong>Note:</strong> Add jobs and run a simulation to see
                  results here.
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === "about" && <About />}
    </div>
  );
}

export default App;
