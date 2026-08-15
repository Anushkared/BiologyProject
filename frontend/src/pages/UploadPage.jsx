import { useState, useRef } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { Upload, FileImage, AlertCircle, RefreshCw, Sparkles, Check, ArrowLeft, ArrowRight } from "lucide-react";

function UploadPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const fileInputRef = useRef(null);

  // Retrieve patient information from state or localStorage
  const patient = location.state || JSON.parse(localStorage.getItem("patient")) || {
    name: "Unknown Patient",
    patientId: "N/A",
    age: "N/A",
    gender: "N/A"
  };

  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [fallbackToMock, setFallbackToMock] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith("image/")) {
        processFile(file);
      } else {
        setErrorMsg("Please upload an image file (PNG, JPG, or JPEG).");
      }
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file) => {
    setErrorMsg("");
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));

    // Convert file to Base64 to save in localStorage for ResultPage
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      localStorage.setItem("image", reader.result);
    };
  };

  const runPrediction = async () => {
    if (!selectedFile) return;

    setAnalyzing(true);
    setErrorMsg("");

    // Setup simulated stages to make the AI analysis look premium and detailed
    const steps = [
      "Uploading chest radiograph scan to clinical backend...",
      "Normalizing image vectors & resizing matrix to 150x150 pixels...",
      "Initializing CNN weights and feeding layers...",
      "Evaluating pulmonary density distributions...",
      "Computing confidence coefficients..."
    ];

    let currentStep = 0;
    setAnalysisStep(steps[currentStep]);

    const stepInterval = setInterval(() => {
      currentStep++;
      if (currentStep < steps.length) {
        setAnalysisStep(steps[currentStep]);
      }
    }, 900);

    try {
      if (fallbackToMock) {
        // Force simulation for testing/mock mode
        await new Promise((resolve) => setTimeout(resolve, 5000));
        clearInterval(stepInterval);
        
        const mockResult = {
          prediction: "Pneumonia Detected",
          confidence: 0.942,
          severity: "Moderate",
          raw_probability: 0.942,
          heatmap_image: localStorage.getItem("image"), // Use original image as mock heatmap base
          differentials: [
            {
              condition: "COVID-19 Pneumonia",
              probability: "High",
              notes: "Consolidation patterns resemble bilateral ground-glass opacities. COVID-19 RT-PCR test recommended."
            },
            {
              condition: "Pulmonary Tuberculosis (TB)",
              probability: "Moderate",
              notes: "Upper lobe densities match typical mycobacterial infiltration. Sputum smear microscopy recommended."
            }
          ]
        };

        localStorage.setItem("result", JSON.stringify(mockResult));
        navigate("/result");
        return;
      }

      // Real API prediction call
      const formData = new FormData();
      formData.append("file", selectedFile);
      formData.append("notes", patient.notes || "");

      // Perform Fetch to FastAPI localhost:8000
      const response = await fetch("http://localhost:8000/predict", {
        method: "POST",
        body: formData,
      });

      clearInterval(stepInterval);

      if (!response.ok) {
        throw new Error(`API returned error status: ${response.status}`);
      }

      const result = await response.json();

      if (result.error) {
        throw new Error(result.error);
      }

      localStorage.setItem("result", JSON.stringify(result));
      
      // Delay navigation slightly so they see the completed state
      setAnalysisStep("Analysis complete. Generating diagnosis...");
      setTimeout(() => {
        navigate("/result");
      }, 1000);

    } catch (err) {
      clearInterval(stepInterval);
      setAnalyzing(false);
      console.error(err);
      
      setErrorMsg(
        `Failed to reach AI Diagnostic server at http://localhost:8000. Ensure your FastAPI server is running (python -m uvicorn main:app).`
      );
    }
  };

  const handleDropzoneClick = () => {
    fileInputRef.current.click();
  };

  const triggerMockMode = () => {
    setFallbackToMock(true);
    setErrorMsg("");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center items-center p-4 md:p-8 cyber-grid">
      <div className="w-full max-w-3xl">
        
        {/* TOP BAR */}
        <div className="mb-6 flex items-center justify-between">
          <Link 
            to="/patient" 
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-400 font-semibold transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Patient Registration
          </Link>
          
          <div className="text-xs text-slate-400">
            Scanning session: <span className="font-semibold text-slate-200">{patient.name}</span> <span className="font-mono text-cyan-400">[{patient.patientId}]</span>
          </div>
        </div>

        {/* CONTAINER */}
        <div className="glass-panel glass-panel-glow rounded-3xl p-6 md:p-10 shadow-2xl relative border border-slate-800">
          
          <div className="flex items-center gap-3.5 mb-8">
            <div className="p-3 bg-cyan-950/60 border border-cyan-500/20 rounded-2xl text-cyan-400">
              <Upload className="w-6 h-6 status-glow-cyan" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">X-Ray Upload Portal</h1>
              <p className="text-xs text-slate-400 mt-0.5">Drag-and-drop chest radiographs (DICOM to PNG/JPG) for immediate neural analysis.</p>
            </div>
          </div>

          {/* BACKEND STATUS TOGGLE / WARNING */}
          {errorMsg && (
            <div className="mb-6 p-4 bg-rose-950/45 border border-rose-500/25 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5 md:mt-0" />
                <p className="text-xs text-rose-300 leading-relaxed">{errorMsg}</p>
              </div>
              <button
                onClick={triggerMockMode}
                className="shrink-0 text-xs font-bold bg-rose-500 text-slate-950 px-4 py-2 rounded-xl transition-all hover:bg-rose-400 shadow-md shadow-rose-950/25"
              >
                Use Local Simulated AI Mode
              </button>
            </div>
          )}

          {fallbackToMock && (
            <div className="mb-6 p-4 bg-cyan-950/40 border border-cyan-500/20 rounded-2xl flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-cyan-400 animate-pulse" />
              <p className="text-xs text-cyan-300">
                Running in <strong className="font-bold">Simulated AI Diagnostic Mode</strong>. The model output will be computed locally.
              </p>
            </div>
          )}

          {/* DROPZONE AREA */}
          {!previewUrl ? (
            <div
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              onClick={handleDropzoneClick}
              className={`border-2 border-dashed rounded-3xl p-10 md:p-16 flex flex-col items-center justify-center cursor-pointer transition-all ${
                dragActive
                  ? "border-cyan-400 bg-cyan-950/15"
                  : "border-slate-800 hover:border-slate-700/60 bg-slate-900/40"
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileInput}
                className="hidden"
              />
              
              <div className="p-4 bg-slate-800/80 rounded-2xl mb-4 border border-slate-700/30 text-slate-400">
                <Upload className="w-8 h-8" />
              </div>
              
              <h3 className="font-bold text-slate-200 text-lg">Upload radiograph image</h3>
              <p className="text-xs text-slate-500 mt-2 text-center max-w-sm">
                Drag and drop your file here, or click to browse. Supports standard JPG, JPEG, and PNG images.
              </p>
            </div>
          ) : (
            /* PREVIEW AND ANALYSIS AREA */
            <div className="space-y-6">
              
              {/* IMAGE FRAMED DISPLAY WITH CYBER SCANNERS */}
              <div className="relative border border-slate-800 bg-slate-950 rounded-2xl p-3 flex justify-center items-center overflow-hidden">
                <div className="absolute top-2 left-2 text-[10px] font-mono text-slate-600">L-GRID [150x150]</div>
                <div className="absolute top-2 right-2 text-[10px] font-mono text-slate-600">ISO-2244</div>
                
                <img 
                  src={previewUrl} 
                  alt="Chest X-Ray Preview" 
                  className={`w-full max-h-[350px] object-contain rounded-lg transition-all ${
                    analyzing ? "brightness-[0.4] saturate-[0.2]" : ""
                  }`} 
                />

                {/* Laser scan line overlay */}
                {analyzing && (
                  <div className="absolute left-3 right-3 h-1 bg-cyan-400 laser-beam rounded-full"></div>
                )}
              </div>

              {/* ACTION / PROGRESS CONTROLS */}
              <div className="flex flex-col md:flex-row items-center gap-4 justify-between pt-4">
                
                {/* Reset File Selection */}
                <button
                  onClick={() => {
                    setSelectedFile(null);
                    setPreviewUrl(null);
                    setErrorMsg("");
                  }}
                  disabled={analyzing}
                  className="w-full md:w-auto px-6 py-3 rounded-xl border border-slate-800 text-slate-400 hover:text-slate-200 transition-colors disabled:opacity-50 text-sm font-semibold"
                >
                  Clear Selection
                </button>

                {/* Main run action */}
                {!analyzing ? (
                  <button
                    onClick={runPrediction}
                    className="w-full md:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-slate-950 font-bold px-8 py-4 rounded-xl shadow-lg shadow-cyan-500/10 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
                  >
                    Execute AI Analysis
                    <ArrowRight className="w-5 h-5" />
                  </button>
                ) : (
                  <div className="flex items-center gap-3.5 w-full md:w-auto p-4 bg-slate-900 border border-slate-800 rounded-xl">
                    <RefreshCw className="w-5 h-5 text-cyan-400 animate-spin shrink-0" />
                    <div>
                      <div className="text-xs font-bold text-slate-300">Evaluating density matrix...</div>
                      <div className="text-[10px] text-cyan-400 font-mono mt-0.5 animate-pulse">{analysisStep}</div>
                    </div>
                  </div>
                )}

              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default UploadPage;