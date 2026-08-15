import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft, User, Fingerprint, Calendar, Phone, Mail, FileText, Activity } from "lucide-react";

function PatientForm() {
  const navigate = useNavigate();

  const [patient, setPatient] = useState({
    name: "",
    patientId: "",
    age: "",
    gender: "Male",
    phone: "",
    email: "",
    notes: "",
  });

  const [touched, setTouched] = useState({
    name: false,
    patientId: false,
  });

  const handleChange = (e) => {
    setPatient({
      ...patient,
      [e.target.name]: e.target.value,
    });
  };

  const handleBlur = (field) => {
    setTouched({
      ...touched,
      [field]: true,
    });
  };

  // Basic validation: Name and PatientID are required
  const isFormValid = patient.name.trim() !== "" && patient.patientId.trim() !== "";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isFormValid) return;

    // Fix the critical bug by writing the patient details directly to localStorage
    localStorage.setItem("patient", JSON.stringify(patient));

    navigate("/upload", {
      state: patient,
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center items-center p-4 md:p-8 cyber-grid">
      <div className="w-full max-w-3xl">
        
        {/* BACK TO DASHBOARD NAVIGATION */}
        <div className="mb-6">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-400 font-semibold transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Back to Dashboard
          </Link>
        </div>

        {/* FORM CONTAINER */}
        <div className="glass-panel glass-panel-glow rounded-3xl p-6 md:p-10 shadow-2xl relative overflow-hidden border border-slate-800">
          <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/5 blur-3xl rounded-full pointer-events-none"></div>
          
          <div className="flex items-center gap-3.5 mb-8">
            <div className="p-3 bg-cyan-950/60 border border-cyan-500/20 rounded-2xl text-cyan-400">
              <User className="w-6 h-6 status-glow-cyan" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">Patient Registration</h1>
              <p className="text-xs text-slate-400 mt-0.5">Collect clinical records & metadata prior to radiograph imaging classification.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* CORE FIELDS SECTION */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Patient Name */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-cyan-400" />
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <input
                    name="name"
                    type="text"
                    placeholder="Enter patient full name"
                    value={patient.name}
                    onChange={handleChange}
                    onBlur={() => handleBlur("name")}
                    className={`w-full pl-4 pr-4 py-3 bg-slate-900/90 border rounded-xl text-slate-200 outline-none transition-all placeholder:text-slate-600 focus:bg-slate-900 ${
                      touched.name && patient.name.trim() === ""
                        ? "border-rose-500/50 focus:border-rose-500/80 focus:ring-1 focus:ring-rose-500/20"
                        : "border-slate-800 focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/20"
                    }`}
                  />
                </div>
                {touched.name && patient.name.trim() === "" && (
                  <p className="text-[11px] text-rose-400 mt-1.5 font-medium">Patient name is required.</p>
                )}
              </div>

              {/* Patient ID */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Fingerprint className="w-3.5 h-3.5 text-cyan-400" />
                  Patient ID (Accession #) <span className="text-rose-500">*</span>
                </label>
                <input
                  name="patientId"
                  type="text"
                  placeholder="e.g. PAT-2026-904"
                  value={patient.patientId}
                  onChange={handleChange}
                  onBlur={() => handleBlur("patientId")}
                  className={`w-full px-4 py-3 bg-slate-900/90 border rounded-xl text-slate-200 outline-none transition-all placeholder:text-slate-600 focus:bg-slate-900 ${
                    touched.patientId && patient.patientId.trim() === ""
                      ? "border-rose-500/50 focus:border-rose-500/80 focus:ring-1 focus:ring-rose-500/20"
                      : "border-slate-800 focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/20"
                  }`}
                />
                {touched.patientId && patient.patientId.trim() === "" && (
                  <p className="text-[11px] text-rose-400 mt-1.5 font-medium">Patient identifier ID is required.</p>
                )}
              </div>

              {/* Age */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                  Age (Years)
                </label>
                <input
                  name="age"
                  type="number"
                  placeholder="e.g. 42"
                  value={patient.age}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-slate-900/90 border border-slate-800 focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/20 rounded-xl text-slate-200 outline-none transition-all placeholder:text-slate-600 focus:bg-slate-900"
                />
              </div>

              {/* Gender */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-cyan-400" />
                  Gender
                </label>
                <select
                  name="gender"
                  value={patient.gender}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-slate-900/90 border border-slate-800 focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/20 rounded-xl text-slate-200 outline-none transition-all focus:bg-slate-900"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-cyan-400" />
                  Phone Number
                </label>
                <input
                  name="phone"
                  type="text"
                  placeholder="Enter phone number"
                  value={patient.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-slate-900/90 border border-slate-800 focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/20 rounded-xl text-slate-200 outline-none transition-all placeholder:text-slate-600 focus:bg-slate-900"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-cyan-400" />
                  Email Address
                </label>
                <input
                  name="email"
                  type="email"
                  placeholder="Enter contact email"
                  value={patient.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-slate-900/90 border border-slate-800 focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/20 rounded-xl text-slate-200 outline-none transition-all placeholder:text-slate-600 focus:bg-slate-900"
                />
              </div>

            </div>

            {/* CLINICAL NOTES */}
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-cyan-400" />
                Symptom Observations / Clinical Notes
              </label>
              <textarea
                name="notes"
                rows="4"
                placeholder="Describe diagnostic symptoms (coughing, dyspnea, fever, chest pain duration, active comorbidities)..."
                value={patient.notes}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-slate-900/90 border border-slate-800 focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/20 rounded-xl text-slate-200 outline-none transition-all placeholder:text-slate-600 focus:bg-slate-900 resize-none"
              />
            </div>

            {/* SUBMIT BUTTON */}
            <div className="pt-4 flex justify-end">
              <button
                type="submit"
                disabled={!isFormValid}
                className={`w-full md:w-auto font-bold px-8 py-4 rounded-xl shadow-lg transition-all ${
                  isFormValid
                    ? "bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-slate-950 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer shadow-cyan-500/10"
                    : "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-800/80"
                }`}
              >
                Proceed to X-Ray Upload
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}

export default PatientForm;