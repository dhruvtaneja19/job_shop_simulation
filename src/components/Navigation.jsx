import { Factory, BarChart3, Info } from "lucide-react";

export default function Navigation({ activeTab, setActiveTab }) {
  const tabs = [
    { id: "input", label: "Job Input", icon: Factory },
    { id: "simulation", label: "Simulation", icon: BarChart3 },
    { id: "about", label: "About", icon: Info },
  ];

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <Factory className="w-8 h-8 text-blue-600" />
            <h1 className="text-xl font-bold text-gray-800">
              Job Shop Scheduler
            </h1>
          </div>

          <div className="flex gap-2">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                  activeTab === id
                    ? "bg-blue-600 text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="font-medium">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
