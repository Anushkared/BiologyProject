import { Link } from "react-router-dom";
import { Activity, Users, ShieldCheck, Zap, ArrowRight, ClipboardList, Upload, Award, FileText } from "lucide-react";

function Home() {
  const scanHistory = [
    { id: "P-1092", name: "John Miller", age: 45, date: "2026-06-09", status: "Pneumonia Detected", confidence: "94.2%", risk: "Severe" },
    { id: "P-1091", name: "Sarah Jenkins", age: 29, date: "2026-06-08", status: "Normal", confidence: "98.7%", risk: "None" },
    { id: "P-1090", name: "Robert Chen", age: 58, date: "2026-06-08", status: "Pneumonia Detected", confidence: "74.8%", risk: "Mild" },
    { id: "P-1089", name: "Emily Watson", age: 34, date: "2026-06-07", status: "Normal", confidence: "99.1%", risk: "None" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row cyber-grid">
      
      {/* SIDEBAR */}
      <aside className="w-full md:w-64 bg-slate-900/80 border-b md:border-b-0 md:border-r border-slate-800 p-6 flex flex-col justify-between shrink-0 backdrop-blur-md">
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2.5 bg-cyan-950 border border-cyan-500/30 rounded-xl text-cyan-400">
              <Activity className="w-6 h-6 status-glow-cyan" />
            </div>
            <div>
              <h2 className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-slate-200 to-cyan-400 bg-clip-text text-transparent">MediVision AI</h2>
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">Diagnostic Core</span>
            </div>
          </div>

          <nav className="space-y-1.5">
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all bg-slate-800 text-cyan-400 border border-cyan-500/10">
              <Activity className="w-4.5 h-4.5 text-cyan-400" />
              Overview
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-slate-400 hover:text-slate-200 hover:bg-slate-800/40">
              <Users className="w-4.5 h-4.5" />
              Patient Logs
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-slate-400 hover:text-slate-200 hover:bg-slate-800/40">
              <ShieldCheck className="w-4.5 h-4.5" />
              Security & Access
            </button>
          </nav>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800 text-xs text-slate-500">
          <p>© 2026 MediVision AI v1.2</p>
          <p className="mt-1 font-mono">Build 2.8.44-STABLE</p>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto max-w-7xl mx-auto w-full">
        {/* HEADER */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
              Clinical Command Center
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              AI-assisted screening system for active radiology workflows.
            </p>
          </div>
          <div className="flex items-center gap-3 self-start md:self-auto">
            <div className="flex items-center gap-2 px-3.5 py-1.5 bg-emerald-950/40 border border-emerald-500/20 text-emerald-400 rounded-full text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 status-glow-cyan animate-pulse"></span>
              FastAPI Core Online
            </div>
            <div className="text-xs text-slate-500 font-mono">
              Server: localhost:8000
            </div>
          </div>
        </header>

        {/* METRICS GRID */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          <div className="glass-panel p-5 rounded-2xl relative overflow-hidden transition-all hover:border-slate-700/50">
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 blur-2xl rounded-full"></div>
            <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Diagnostics Run</span>
            <div className="text-2xl font-bold mt-2 text-white">2,490</div>
            <span className="text-[10px] text-emerald-400 mt-1.5 flex items-center gap-1 font-semibold">
              ↑ 12% from last week
            </span>
          </div>

          <div className="glass-panel p-5 rounded-2xl relative overflow-hidden transition-all hover:border-slate-700/50">
            <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 blur-2xl rounded-full"></div>
            <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">AI Model Accuracy</span>
            <div className="text-2xl font-bold mt-2 text-white">92.4%</div>
            <span className="text-[10px] text-slate-400 mt-1.5 flex items-center gap-1">
              Validated on NIH dataset
            </span>
          </div>

          <div className="glass-panel p-5 rounded-2xl relative overflow-hidden transition-all hover:border-slate-700/50">
            <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 blur-2xl rounded-full"></div>
            <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Avg Scan Latency</span>
            <div className="text-2xl font-bold mt-2 text-white">1.25s</div>
            <span className="text-[10px] text-cyan-400 mt-1.5 flex items-center gap-1">
              GPU acceleration active
            </span>
          </div>

          <div className="glass-panel p-5 rounded-2xl relative overflow-hidden transition-all hover:border-slate-700/50">
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 blur-2xl rounded-full"></div>
            <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">System Accuracy Rate</span>
            <div className="text-2xl font-bold mt-2 text-white">Stable</div>
            <span className="text-[10px] text-emerald-400 mt-1.5 flex items-center gap-1 font-semibold">
              0 pipeline faults reported
            </span>
          </div>
        </section>

        {/* DIAGNOSIS STARTER PANEL */}
        <section className="glass-panel border-cyan-950 bg-gradient-to-r from-slate-900/60 to-slate-950/60 rounded-3xl p-8 md:p-10 mb-10 relative overflow-hidden shadow-xl border border-cyan-500/10">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none"></div>
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full pointer-events-none"></div>
          
          <div className="max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-full text-xs font-semibold mb-6">
              <Zap className="w-3.5 h-3.5" />
              Advanced Neural Vision Model Active
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Initiate Fast Chest X-Ray AI Diagnostics
            </h2>
            <p className="text-slate-300 mt-4 text-base leading-relaxed">
              Upload chest radiographs to run classification predictions for signs of Pneumonia. Our high-precision model maps density grids to assess clinical severity in real-time.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
              <Link to="/patient" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-slate-950 font-bold px-8 py-4 rounded-xl shadow-lg shadow-cyan-500/20 transition-all hover:-translate-y-0.5 active:translate-y-0">
                  Begin Diagnostic Run
                  <ArrowRight className="w-5 h-5 text-slate-950" />
                </button>
              </Link>
              <button className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-4 rounded-xl border border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-900 transition-all">
                Learn About the AI Model
              </button>
            </div>
          </div>
        </section>

        {/* WORKFLOW PIPELINE VISUALIZER */}
        <section className="mb-10">
          <h3 className="text-lg font-bold text-slate-200 mb-6 flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-cyan-400" />
            Radiology Diagnostic Workflow
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="glass-panel p-5 rounded-2xl flex items-start gap-4">
              <div className="p-3 bg-slate-800 rounded-xl text-slate-300 shrink-0">
                <ClipboardList className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-500">STEP 01</span>
                <h4 className="font-semibold text-slate-200 mt-1 text-sm">Register Patient</h4>
                <p className="text-xs text-slate-400 mt-1">Capture age, phone, and clinical notes metadata.</p>
              </div>
            </div>

            <div className="glass-panel p-5 rounded-2xl flex items-start gap-4">
              <div className="p-3 bg-slate-800 rounded-xl text-slate-300 shrink-0">
                <Upload className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-500">STEP 02</span>
                <h4 className="font-semibold text-slate-200 mt-1 text-sm">Upload Radiograph</h4>
                <p className="text-xs text-slate-400 mt-1">Drag and drop chest X-ray scans in high fidelity.</p>
              </div>
            </div>

            <div className="glass-panel p-5 rounded-2xl flex items-start gap-4">
              <div className="p-3 bg-slate-800 rounded-xl text-slate-300 shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-500">STEP 03</span>
                <h4 className="font-semibold text-slate-200 mt-1 text-sm">AI Classification</h4>
                <p className="text-xs text-slate-400 mt-1">Deep Learning CNN models evaluate density markers.</p>
              </div>
            </div>

            <div className="glass-panel p-5 rounded-2xl flex items-start gap-4">
              <div className="p-3 bg-slate-800 rounded-xl text-slate-300 shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-500">STEP 04</span>
                <h4 className="font-semibold text-slate-200 mt-1 text-sm">Clinical Report</h4>
                <p className="text-xs text-slate-400 mt-1">Export high-resolution PDF with metrics and notes.</p>
              </div>
            </div>
          </div>
        </section>

        {/* SCAN LOGS / HISTORY */}
        <section className="glass-panel rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-slate-200 flex items-center gap-2">
                <FileText className="w-5 h-5 text-cyan-400" />
                Recent Diagnostic Scans
              </h3>
              <p className="text-xs text-slate-400 mt-1">Logs of the last computed X-Ray classification runs.</p>
            </div>
            <button className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 self-start sm:self-auto transition-colors">
              View Complete Logs
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="bg-slate-900/40 text-slate-400 font-semibold border-b border-slate-800/85">
                  <th className="p-4">Patient ID</th>
                  <th className="p-4">Name</th>
                  <th className="p-4">Age</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Diagnosis Outcome</th>
                  <th className="p-4 text-right">Confidence</th>
                  <th className="p-4 text-center">Severity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {scanHistory.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-900/30 transition-colors">
                    <td className="p-4 font-mono font-bold text-slate-300 text-xs">{item.id}</td>
                    <td className="p-4 font-semibold text-slate-200">{item.name}</td>
                    <td className="p-4 text-slate-300">{item.age}</td>
                    <td className="p-4 text-slate-400 text-xs">{item.date}</td>
                    <td className="p-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        item.status.includes("Pneumonia") 
                          ? "bg-rose-950/45 border border-rose-500/20 text-rose-400" 
                          : "bg-emerald-950/45 border border-emerald-500/20 text-emerald-400"
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="p-4 text-right font-mono font-bold text-slate-300">{item.confidence}</td>
                    <td className="p-4 text-center">
                      <span className={`text-xs font-bold ${
                        item.risk === "Severe" 
                          ? "text-rose-400" 
                          : item.risk === "Mild" 
                            ? "text-amber-400" 
                            : item.risk === "Moderate"
                              ? "text-orange-400"
                              : "text-slate-400"
                      }`}>
                        {item.risk}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Home;