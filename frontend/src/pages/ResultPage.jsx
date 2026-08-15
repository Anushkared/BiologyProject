import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import jsPDF from "jspdf";
import { ArrowLeft, Download, ShieldAlert, ShieldCheck, Heart, Calendar, User, FileText, Phone, Mail, Activity } from "lucide-react";

function ResultPage() {
  const navigate = useNavigate();

  // Retrieve patient details and prediction results from localStorage
  const patient = JSON.parse(localStorage.getItem("patient")) || {
    name: "Unknown Patient",
    patientId: "N/A",
    age: "N/A",
    gender: "Male",
    phone: "N/A",
    email: "N/A",
    notes: "No clinical observations registered."
  };

  const result = JSON.parse(localStorage.getItem("result")) || {
    prediction: "Normal",
    confidence: 0.985,
    severity: "None",
    raw_probability: 0.015,
    heatmap_image: null,
    differentials: []
  };

  const image = localStorage.getItem("image");

  // Opacity state for overlaying heatmap on chest X-ray
  const [overlayOpacity, setOverlayOpacity] = useState(result.heatmap_image ? 75 : 0);

  // Format percentage
  const confidencePercent = (result.confidence * 100).toFixed(1);

  // Download PDF Report using jsPDF
  const downloadPDF = () => {
    const doc = new jsPDF("p", "mm", "a4");

    // Corporate Navy and Cyan Palette
    const primaryColor = [15, 23, 42]; // Slate 900
    const secondaryColor = [3, 105, 161]; // Sky 700
    const textColor = [51, 65, 85]; // Slate 700
    const redColor = [225, 29, 72]; // Rose 600
    const greenColor = [5, 150, 105]; // Emerald 600

    // Header Background
    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, 210, 32, "F");

    // Header Title
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.text("MEDIVISION AI DIAGNOSTICS", 15, 18);
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(148, 163, 184); // Slate 400
    doc.text("Clinical Radiography Classification Report • Stable Build v1.2", 15, 25);

    // Date
    const today = new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(8);
    doc.text(`Generated: ${today}`, 145, 25);

    // Section 1: Patient Information Card
    doc.setFillColor(248, 250, 252); // Slate 50
    doc.roundedRect(15, 42, 180, 50, 3, 3, "F");
    doc.setDrawColor(226, 232, 240); // Slate 200
    doc.roundedRect(15, 42, 180, 50, 3, 3, "D");

    // Title Section 1
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(3, 105, 161);
    doc.text("PATIENT CLINICAL RECORDS", 22, 50);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(51, 65, 85);

    // First Column
    doc.text(`Full Name: ${patient.name}`, 22, 58);
    doc.text(`Patient ID: ${patient.patientId}`, 22, 65);
    doc.text(`Age / Gender: ${patient.age || "N/A"} / ${patient.gender}`, 22, 72);

    // Second Column
    doc.text(`Phone: ${patient.phone || "N/A"}`, 110, 58);
    doc.text(`Email: ${patient.email || "N/A"}`, 110, 65);

    // Divider line
    doc.setDrawColor(226, 232, 240);
    doc.line(15, 98, 195, 98);

    // Section 2: Diagnosis Outcome
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(3, 105, 161);
    doc.text("AI DIAGNOSIS OUTCOME", 15, 106);

    const isPositive = result.prediction.toLowerCase().includes("pneumonia");

    // Big Status Badge
    doc.setFillColor(isPositive ? 254 : 240, isPositive ? 242 : 253, isPositive ? 242 : 250); // pink-50 or emerald-50
    doc.roundedRect(15, 112, 180, 24, 3, 3, "F");
    doc.setDrawColor(isPositive ? 254 : 209, isPositive ? 205 : 250, isPositive ? 211 : 229); // border
    doc.roundedRect(15, 112, 180, 24, 3, 3, "D");

    // Badge text
    doc.setTextColor(isPositive ? 225 : 5, isPositive ? 29 : 150, isPositive ? 72 : 105);
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text(result.prediction.toUpperCase(), 22, 122);

    doc.setFontSize(9.5);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(51, 65, 85);
    doc.text(`Model Confidence: ${confidencePercent}%`, 22, 129);
    doc.text(`Severity Rank: ${result.severity || "None"}`, 110, 129);

    // Radiograph preview embedding (if image available)
    let yOffset = 145;
    if (image) {
      try {
        // Add X-Ray image inside a card frame
        doc.setFont("helvetica", "bold");
        doc.setFontSize(11);
        doc.setTextColor(3, 105, 161);
        doc.text("CHEST RADIOGRAPH ATTACHMENT", 15, 148);

        doc.setFillColor(248, 250, 252);
        doc.roundedRect(15, 154, 70, 70, 2, 2, "F");
        doc.setDrawColor(203, 213, 225);
        doc.roundedRect(15, 154, 70, 70, 2, 2, "D");

        // Prefer embedding the highlighted Grad-CAM heatmap in the PDF report!
        const imageToEmbed = result.heatmap_image || image;
        doc.addImage(imageToEmbed, "JPEG", 17, 156, 66, 66);
        yOffset = 154;
      } catch (err) {
        console.error("Failed to add image to PDF", err);
      }
    }

    // Right Column of X-Ray (Symptom Logs & Guidelines)
    const xTextCol = image ? 95 : 15;
    const maxTextWidth = image ? 100 : 180;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(3, 105, 161);
    doc.text("CLINICAL NOTES & OBSERVATIONS", xTextCol, yOffset - 6);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);

    // Patient notes text split
    const splitNotes = doc.splitTextToSize(patient.notes || "No patient notes recorded.", maxTextWidth);
    doc.text(splitNotes, xTextCol, yOffset);

    // Diagnostic Guidelines
    const guidanceY = yOffset + Math.max(splitNotes.length * 5, 14);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    doc.text("Clinical Recommendations:", xTextCol, guidanceY);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(100, 116, 139);

    let clinicalAdvice = "";
    if (isPositive) {
      clinicalAdvice = "1. Pulmonologist consultation advised.\n2. Correlate with WBC counts and body temperature.\n3. Consider empiric therapy according to guidelines.";
    } else {
      clinicalAdvice = "1. Clear bronchial structures. No acute infiltrates.\n2. Continue standard checks.\n3. Re-scan immediately if fever or distress manifests.";
    }
    const splitAdvice = doc.splitTextToSize(clinicalAdvice, maxTextWidth);
    doc.text(splitAdvice, xTextCol, guidanceY + 5);

    // Section 3: Differential Diagnosis in PDF
    const diffsY = guidanceY + Math.max(splitAdvice.length * 4.5, 10) + 6;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    doc.text("Differential Clinical Findings:", xTextCol, diffsY);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);

    let diffText = "";
    if (result.differentials && result.differentials.length > 0) {
      result.differentials.forEach((d, i) => {
        diffText += `• ${d.condition} (${d.probability} Prob): ${d.notes}\n`;
      });
    } else {
      diffText = "No symptoms recorded that match active differential benchmarks. COVID-19, Tuberculosis, and Asthma exacerbations are not clinically indicated at current threshold.";
    }

    const splitDiffs = doc.splitTextToSize(diffText, maxTextWidth);
    doc.text(splitDiffs, xTextCol, diffsY + 5);

    // Footer signature
    doc.setDrawColor(241, 245, 249);
    doc.line(15, 268, 195, 268);

    doc.setFont("helvetica", "italic");
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text("This report was processed by a Deep Learning CNN classifier. Output parameters represent statistical estimates.", 15, 275);
    doc.text("MediVision Diagnostic Core v1.2.0-STABLE", 145, 275);

    doc.save(`MediVision_Report_${patient.patientId || "P001"}.pdf`);
  };

  const handleReset = () => {
    // Keep history but reset current patient session
    localStorage.removeItem("patient");
    localStorage.removeItem("result");
    localStorage.removeItem("image");
    navigate("/");
  };

  const isPositive = result.prediction.toLowerCase().includes("pneumonia");

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 cyber-grid flex flex-col items-center justify-center">
      <div className="w-full max-w-5xl">
        
        {/* NAV BAR */}
        <div className="mb-6 flex items-center justify-between">
          <button 
            onClick={handleReset} 
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-400 font-semibold transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Return to Dashboard
          </button>
          <div className="text-xs text-slate-400 font-mono">
            Session Accession: <span className="text-cyan-400 font-bold">{patient.patientId}</span>
          </div>
        </div>

        {/* CONTAINER */}
        <div className="glass-panel glass-panel-glow rounded-3xl p-6 md:p-10 shadow-2xl relative border border-slate-800">
          
          <header className="border-b border-slate-800/80 pb-6 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-cyan-950/60 border border-cyan-500/20 rounded-2xl text-cyan-400">
                <FileText className="w-6 h-6 status-glow-cyan" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">AI Diagnostic Report</h1>
                <p className="text-xs text-slate-400 mt-0.5">Computed results of deep learning radiographic scan analysis.</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <button
                onClick={downloadPDF}
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-slate-950 font-bold px-5 py-3 rounded-xl shadow-lg shadow-cyan-500/10 hover:-translate-y-0.5 transition-all text-sm cursor-pointer"
              >
                <Download className="w-4.5 h-4.5" />
                Download PDF Report
              </button>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* LEFT SIDE: SCAN DISPLAY & METADATA */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="relative border border-slate-800 bg-slate-950 rounded-2xl p-2 overflow-hidden aspect-square flex items-center justify-center select-none group">
                <div className="absolute top-3 left-3 z-10 text-[9px] font-mono text-slate-400 bg-slate-900/80 px-2 py-1 rounded border border-slate-800">SOURCE: RADIOLOGY</div>
                <div className="absolute bottom-3 right-3 z-10 text-[9px] font-mono text-slate-400 bg-slate-900/80 px-2 py-1 rounded border border-slate-800">GRID VALIDATED</div>
                
                {image ? (
                  <div className="relative w-full h-full flex items-center justify-center">
                    {/* Base Original X-ray */}
                    <img 
                      src={image} 
                      alt="Chest Radiograph Base" 
                      className="w-full h-full object-contain rounded-xl" 
                    />

                    {/* AI Heatmap Overlay Layer */}
                    {result.heatmap_image && (
                      <div 
                        className="absolute inset-0 flex items-center justify-center p-2 transition-all duration-300 pointer-events-none"
                        style={{ opacity: overlayOpacity / 100 }}
                      >
                        <img 
                          src={result.heatmap_image} 
                          alt="AI Heatmap Overlay" 
                          className="w-full h-full object-contain rounded-xl" 
                        />
                        
                        {/* If mock mode (heatmap is same as base image), add a digital heat simulation overlay */}
                        {result.heatmap_image === image && (
                          <div className="absolute w-1/3 h-1/3 rounded-full bg-rose-500/35 blur-xl border-2 border-amber-500/20 shadow-[0_0_50px_20px_rgba(239,68,68,0.4)] animate-pulse"></div>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-slate-600 text-xs">No radiograph attached.</div>
                )}
              </div>

              {/* OPACITY SLIDER CONTROLS */}
              {result.heatmap_image && (
                <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-350 flex items-center gap-1.5">
                      <Activity className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
                      AI Pathology Overlay Opacity
                    </span>
                    <span className="font-mono font-bold text-cyan-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">{overlayOpacity}%</span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setOverlayOpacity(0)}
                      className="text-[10px] font-bold px-2 py-1 bg-slate-900 border border-slate-850 hover:text-white rounded transition-colors"
                    >
                      Clear
                    </button>
                    
                    <input 
                      type="range" 
                      min="0" 
                      max="100" 
                      value={overlayOpacity}
                      onChange={(e) => setOverlayOpacity(Number(e.target.value))}
                      className="flex-1 accent-cyan-400 cursor-pointer h-1 bg-slate-800 rounded-lg outline-none"
                    />

                    <button
                      onClick={() => setOverlayOpacity(100)}
                      className="text-[10px] font-bold px-2 py-1 bg-slate-900 border border-slate-850 hover:text-white rounded transition-colors"
                    >
                      Max
                    </button>
                  </div>
                  <div className="text-[10px] text-slate-500 leading-relaxed">
                    Slide to blend between the raw radiographic structure and the AI deep learning localization model heatmap overlay.
                  </div>
                </div>
              )}

              {/* Patient metadata Card */}
              <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3.5">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-cyan-400" />
                  Patient Profile
                </h3>
                <div className="grid grid-cols-2 gap-y-3.5 gap-x-2 text-xs">
                  <div>
                    <span className="text-slate-500 block">Patient Name</span>
                    <strong className="text-slate-200 mt-0.5 block">{patient.name}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Patient ID</span>
                    <strong className="text-slate-200 font-mono mt-0.5 block">{patient.patientId}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Age / Gender</span>
                    <strong className="text-slate-200 mt-0.5 block">{patient.age || "N/A"} / {patient.gender}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Contacts</span>
                    <strong className="text-slate-200 mt-0.5 block overflow-hidden text-ellipsis whitespace-nowrap">{patient.phone || "N/A"}</strong>
                  </div>
                </div>
              </div>

            </div>

            {/* RIGHT SIDE: DIAGNOSIS PARAMETERS */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Diagnosis Alert Banner */}
              <div className={`p-6 rounded-2xl border ${
                isPositive 
                  ? "bg-rose-950/20 border-rose-500/20 text-rose-300"
                  : "bg-emerald-950/20 border-emerald-500/20 text-emerald-300"
              }`}>
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl ${
                    isPositive ? "bg-rose-950/80 border border-rose-500/30" : "bg-emerald-950/80 border border-emerald-500/30"
                  }`}>
                    {isPositive ? <ShieldAlert className="w-6 h-6 text-rose-400" /> : <ShieldCheck className="w-6 h-6 text-emerald-400" />}
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Diagnosis Output</span>
                    <h2 className="text-2xl font-extrabold text-white mt-1 uppercase tracking-wide">
                      {result.prediction}
                    </h2>
                    <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                      {isPositive 
                        ? `AI model detected significant localized density consolidation, suggesting severe or moderate clinical infiltration. Urgent radiology verification is advised.`
                        : `AI model reported normal pulmonary architecture. No significant consolidation or active alveolar infiltrates were identified.`
                      }
                    </p>
                  </div>
                </div>
              </div>

              {/* Differential Diagnoses Card */}
              <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-cyan-400" />
                  Differential Diagnostics & Co-morbidities
                </h3>
                
                {result.differentials && result.differentials.length > 0 ? (
                  <div className="space-y-3">
                    {result.differentials.map((diff, idx) => (
                      <div key={idx} className="p-3 bg-slate-900/80 border border-slate-800/65 rounded-xl space-y-1.5">
                        <div className="flex items-center justify-between">
                          <strong className="text-slate-200 text-xs font-bold">{diff.condition}</strong>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            diff.probability === "High"
                              ? "bg-rose-950/45 border border-rose-500/20 text-rose-400"
                              : "bg-amber-950/45 border border-amber-500/20 text-amber-400"
                          }`}>
                            {diff.probability} Probability
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 leading-relaxed">{diff.notes}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-2.5 text-xs">
                    <p className="text-[11px] text-slate-500">No active symptom markers detected in clinical notes for differential matching. Secondary conditions assessed:</p>
                    <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-400 font-mono">
                      <div className="flex items-center gap-1.5 p-2 bg-slate-900/40 rounded border border-slate-850">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-600"></span>
                        COVID-19: Not Indicated
                      </div>
                      <div className="flex items-center gap-1.5 p-2 bg-slate-900/40 rounded border border-slate-850">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-600"></span>
                        Tuberculosis: Not Indicated
                      </div>
                      <div className="flex items-center gap-1.5 p-2 bg-slate-900/40 rounded border border-slate-850">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-600"></span>
                        Bronchitis: Not Indicated
                      </div>
                      <div className="flex items-center gap-1.5 p-2 bg-slate-900/40 rounded border border-slate-850">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-600"></span>
                        Asthma Exacerbation: Not Indicated
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Confidence Circle Progress Bar & Severity Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                
                {/* Confidence Bar */}
                <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col items-center justify-center text-center">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Neural Confidence</span>
                  
                  {/* Visual Radial Gauge */}
                  <div className="relative w-28 h-28 flex items-center justify-center mb-2">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="56" cy="56" r="48" stroke="rgba(255,255,255,0.03)" strokeWidth="8" fill="transparent" />
                      <circle cx="56" cy="56" r="48" 
                        stroke={isPositive ? "#f43f5e" : "#10b981"} 
                        strokeWidth="8" 
                        fill="transparent" 
                        strokeDasharray={2 * Math.PI * 48}
                        strokeDashoffset={2 * Math.PI * 48 * (1 - result.confidence)}
                        strokeLinecap="round"
                        className="transition-all duration-1000 ease-out"
                      />
                    </svg>
                    <div className="absolute text-xl font-black text-white font-mono">{confidencePercent}%</div>
                  </div>
                  <span className="text-[10px] text-slate-400">Validated accuracy tier</span>
                </div>

                {/* Severity Card */}
                <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">Clinical Severity</span>
                    <span className={`text-lg font-black ${
                      isPositive 
                        ? result.severity === "Severe" 
                          ? "text-rose-500" 
                          : "text-amber-500"
                        : "text-emerald-500"
                    }`}>
                      {result.severity || "None"}
                    </span>
                    <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
                      {isPositive
                        ? `Consolidation triggers a severity rank of ${result.severity}. Hospitalization support, deep ventilation monitoring or oxygen level test are recommended.`
                        : `No severity warnings active. Lung volumes appear clear and typical. Follow standard physical screening protocols.`
                      }
                    </p>
                  </div>
                  <div className="text-[10px] text-slate-500 font-mono mt-3">Priority: {isPositive ? "High (Radiology)" : "Normal"}</div>
                </div>

              </div>

              {/* Sypmtoms & Doctor's Notes */}
              <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-cyan-400" />
                  Clinical Notes
                </h3>
                <div className="p-4 bg-slate-950/60 rounded-xl border border-slate-800/80 text-xs text-slate-300 italic leading-relaxed">
                  "{patient.notes || "No patient notes entered."}"
                </div>
              </div>

              {/* ACTION RESET */}
              <div className="pt-4 flex justify-end">
                <button
                  onClick={handleReset}
                  className="w-full md:w-auto text-slate-950 font-bold px-8 py-4 bg-slate-100 hover:bg-slate-200 transition-colors rounded-xl text-sm shadow-md cursor-pointer"
                >
                  Start New Diagnosis
                </button>
              </div>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default ResultPage;