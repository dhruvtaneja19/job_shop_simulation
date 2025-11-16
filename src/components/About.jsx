import { Github, ExternalLink } from "lucide-react";

export default function About() {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          About Job Shop Scheduling Simulation
        </h2>

        <div className="prose max-w-none">
          <section className="mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              🧠 What is Job Shop Scheduling?
            </h3>
            <p className="text-gray-700 leading-relaxed">
              Job Shop Scheduling is a complex optimization problem where
              multiple jobs need to be processed on multiple machines. Each job
              consists of a sequence of operations, and each operation must be
              performed on a specific machine for a defined duration. The goal
              is to minimize the total completion time (makespan) while
              respecting machine availability and job sequences.
            </p>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              🧩 Implemented Algorithms
            </h3>
            <div className="space-y-4">
              <div className="p-4 bg-green-50 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">
                  FCFS (First Come First Serve)
                </h4>
                <p className="text-green-800 text-sm">
                  Processes jobs in the order they are added. Simple and fair,
                  but may not provide optimal makespan. Good baseline algorithm.
                </p>
              </div>

              <div className="p-4 bg-purple-50 rounded-lg">
                <h4 className="font-semibold text-purple-900 mb-2">
                  SJF (Shortest Job First)
                </h4>
                <p className="text-purple-800 text-sm">
                  Prioritizes jobs with shorter total processing times. Tends to
                  reduce average waiting time and can provide better throughput.
                </p>
              </div>

              <div className="p-4 bg-orange-50 rounded-lg">
                <h4 className="font-semibold text-orange-900 mb-2">
                  Priority Scheduling
                </h4>
                <p className="text-orange-800 text-sm">
                  Processes jobs based on assigned priority values (1 =
                  highest). Useful when certain jobs are more critical than
                  others.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              📈 Performance Metrics
            </h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">•</span>
                <div>
                  <strong>Makespan:</strong> Total time to complete all jobs
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">•</span>
                <div>
                  <strong>Machine Utilization:</strong> Percentage of time each
                  machine is actively processing
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">•</span>
                <div>
                  <strong>Average Waiting Time:</strong> Average idle time
                  across all jobs
                </div>
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              🏗️ Technical Stack
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-blue-50 rounded">
                <strong className="text-blue-900">React.js</strong>
                <p className="text-sm text-blue-700">Frontend framework</p>
              </div>
              <div className="p-3 bg-blue-50 rounded">
                <strong className="text-blue-900">Vite</strong>
                <p className="text-sm text-blue-700">Build tool</p>
              </div>
              <div className="p-3 bg-blue-50 rounded">
                <strong className="text-blue-900">Tailwind CSS</strong>
                <p className="text-sm text-blue-700">Styling</p>
              </div>
              <div className="p-3 bg-blue-50 rounded">
                <strong className="text-blue-900">localStorage</strong>
                <p className="text-sm text-blue-700">Data persistence</p>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              🚀 How to Use
            </h3>
            <ol className="list-decimal list-inside space-y-2 text-gray-700">
              <li>
                Navigate to the <strong>Job Input</strong> tab
              </li>
              <li>
                Add a job name and operations (Machine ID + Processing Time)
              </li>
              <li>Click "Add Job to Queue" to add more jobs</li>
              <li>Select a scheduling algorithm (FCFS, SJF, or Priority)</li>
              <li>
                View the Gantt chart visualization and performance metrics
              </li>
            </ol>
          </section>

          <section>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              💡 Features
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-gray-700">
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                Dynamic job and operation input
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                Multiple scheduling algorithms
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                Interactive Gantt chart
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                Real-time performance metrics
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                localStorage persistence
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                Responsive design
              </li>
            </ul>
          </section>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-center text-gray-600 text-sm">
            Built with ❤️ using React.js and Tailwind CSS
          </p>
        </div>
      </div>
    </div>
  );
}
