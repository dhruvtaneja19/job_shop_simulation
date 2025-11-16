# 🏭 Job Shop Scheduling Simulation

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-7.1-646CFF?style=for-the-badge&logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

> A powerful **Job Shop Scheduling Simulation** web app built with React.js that allows users to visualize and compare different scheduling algorithms through an interactive Gantt chart interface.

![Job Shop Scheduler Demo](https://via.placeholder.com/800x400/3b82f6/ffffff?text=Job+Shop+Scheduler)

---

## 🌟 Features

✨ **Core Functionality**

- 🎯 **Dynamic Job Input** - Add multiple jobs with custom operations
- 🤖 **Multiple Algorithms** - FCFS, SJF, and Priority scheduling
- 📊 **Gantt Chart Visualization** - Interactive timeline view
- 📈 **Performance Metrics** - Makespan, utilization, waiting times
- 💾 **Data Persistence** - localStorage for session management
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile

---

## 🧠 What is Job Shop Scheduling?

Job Shop Scheduling is a complex optimization problem where:

- Multiple **jobs** need to be processed
- Each job has a sequence of **operations**
- Each operation requires a specific **machine**
- Goal: Minimize total completion time (**makespan**)

### 📚 Implemented Algorithms

| Algorithm    | Description               | Use Case                   |
| ------------ | ------------------------- | -------------------------- |
| **FCFS**     | First Come First Serve    | Simple, fair baseline      |
| **SJF**      | Shortest Job First        | Minimize average wait time |
| **Priority** | Priority-based scheduling | Critical jobs first        |

---

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/job-shop-scheduler.git

# Navigate to project directory
cd job-shop-scheduler

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

---

## 📖 How to Use

1. **Add Jobs**

   - Navigate to the "Job Input" tab
   - Enter job name and priority
   - Add operations (Machine ID + Processing Time)
   - Click "Add Job to Queue"

2. **Run Simulation**

   - Select a scheduling algorithm (FCFS, SJF, or Priority)
   - View results in the "Simulation" tab

3. **Analyze Results**
   - Examine the Gantt chart visualization
   - Review performance metrics
   - Compare different algorithms

---

## 🏗️ Technical Stack

| Technology       | Purpose                 |
| ---------------- | ----------------------- |
| **React 18**     | Frontend framework      |
| **Vite**         | Build tool & dev server |
| **Tailwind CSS** | Styling framework       |
| **Lucide React** | Icon library            |
| **localStorage** | Data persistence        |

---

## 📁 Project Structure

```
job-shop-scheduler/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx       # Top navigation bar
│   │   ├── JobInputForm.jsx     # Job input interface
│   │   ├── GanttChart.jsx       # Gantt chart visualization
│   │   ├── MetricsDisplay.jsx   # Performance metrics
│   │   └── About.jsx            # About page
│   ├── utils/
│   │   ├── scheduler.js         # Scheduling algorithms
│   │   └── storage.js           # localStorage utilities
│   ├── App.jsx                  # Main app component
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
├── public/
├── package.json
└── README.md
```

---

## 🎨 Screenshots

### Job Input Interface

![Job Input](https://via.placeholder.com/600x400/10b981/ffffff?text=Job+Input+Form)

### Gantt Chart Visualization

![Gantt Chart](https://via.placeholder.com/600x400/3b82f6/ffffff?text=Gantt+Chart)

### Performance Metrics

![Metrics](https://via.placeholder.com/600x400/f59e0b/ffffff?text=Performance+Metrics)

---

## 📊 Performance Metrics Explained

| Metric                   | Description                             |
| ------------------------ | --------------------------------------- |
| **Makespan**             | Total time to complete all jobs         |
| **Machine Utilization**  | Percentage of time each machine is busy |
| **Average Wait Time**    | Average idle time across all jobs       |
| **Job Completion Times** | Individual job finish times             |

---

## 🎯 Algorithm Comparison

### Example Scenario

3 jobs with varying processing times:

| Algorithm | Makespan | Avg Wait Time | Best For                |
| --------- | -------- | ------------- | ----------------------- |
| FCFS      | 45 units | 12.5 units    | Fair distribution       |
| SJF       | 38 units | 8.2 units     | Throughput optimization |
| Priority  | 42 units | 10.1 units    | Critical jobs           |

---

## 🔧 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

---

## 🌈 Customization

### Adding a New Algorithm

1. Create algorithm function in `src/utils/scheduler.js`
2. Add case in `App.jsx` switch statement
3. Add button in `JobInputForm.jsx`

```javascript
// Example: Add Round Robin algorithm
export function roundRobinScheduler(jobs, timeQuantum) {
  // Your implementation
}
```

---

## 📈 Future Enhancements

- [ ] Export results as CSV/PDF
- [ ] Animated job execution
- [ ] Advanced algorithms (Genetic Algorithm, Simulated Annealing)
- [ ] Job editing and deletion
- [ ] Multiple scheduling criteria optimization
- [ ] Historical comparison dashboard

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Your Name**

- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)

---

## 🙏 Acknowledgments

- React.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Lucide for beautiful icons
- Community for inspiration and support

---

## 📮 Support

If you found this project helpful, please give it a ⭐️!

For issues and questions, please use the [GitHub Issues](https://github.com/yourusername/job-shop-scheduler/issues) page.

---

<p align="center">Made with ❤️ using React.js and Tailwind CSS</p>

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
