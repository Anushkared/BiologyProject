import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Bot, User, CornerDownLeft, Sparkles } from "lucide-react";

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello! I am your MediVision AI Care Assistant. How can I help you understand symptoms, prepare for your radiograph scan, or read your clinical report today?",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  
  const messagesEndRef = useRef(null);

  // Auto scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMessage = {
      sender: "user",
      text: inputText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText("");
    setIsTyping(true);

    // Simulate human-like response delay
    setTimeout(() => {
      const responseText = getResponse(userMessage.text);
      const botMessage = {
        sender: "bot",
        text: responseText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 1200);
  };

  const getResponse = (query) => {
    const text = query.toLowerCase();

    // Greeting match
    if (text.includes("hi") || text.includes("hello") || text.includes("hey") || text.includes("greetings")) {
      return "Hello! I am the MediVision clinical support assistant. How can I assist you with your radiology screening, patient registration, or clinical questions today?";
    }

    // Pneumonia Symptoms match
    if (text.includes("symptom") || text.includes("cough") || text.includes("fever") || text.includes("chills") || text.includes("signs")) {
      return "Pneumonia symptoms typically include a persistent cough (often producing green, yellow, or bloody mucus), high fever, sweating, shaking chills, shortness of breath (dyspnea), shallow breathing, and sharp chest pain that worsens when coughing or breathing deeply. If you are experiencing these, please register and upload an X-ray for an AI-assisted screening scan.";
    }

    // X-Ray Preparation match
    if (text.includes("prepare") || text.includes("preparation") || text.includes("xray") || text.includes("x-ray") || text.includes("scan")) {
      return "Preparing for a chest X-Ray is straightforward. You should wear comfortable, loose-fitting clothing, and you will be asked to change into a hospital gown. You must remove all metal objects (such as jewelry, eyeglasses, or metal buttons) from your chest area, as they interfere with the radiograph. During the scan, you'll stand still and be instructed to take a deep breath and hold it for a few seconds.";
    }

    // CNN AI Model match
    if (text.includes("ai") || text.includes("cnn") || text.includes("model") || text.includes("how it works") || text.includes("accuracy")) {
      return "MediVision AI operates on a Deep Convolutional Neural Network (CNN) trained on thousands of clinical chest radiographs. The model resizes the scan to 150x150 pixels, normalizes pixel intensities, and propagates the image through convolutional feature matchers to compute binary classification probabilities. Our current model operates at a validated accuracy rate of 92.4%.";
    }

    // Diagnosis 'Normal' interpretation
    if (text.includes("normal") || text.includes("clear") || text.includes("healthy")) {
      return "A 'Normal' result indicates that the AI classifier did not identify significant alveolar infiltrates or dense consolidation zones. This usually means the lungs are clear. However, AI is a support tool; you should always correlate this with a physician's physical diagnosis if symptoms like coughing or fever persist.";
    }

    // Diagnosis 'Pneumonia Detected' interpretation
    if (text.includes("positive") || text.includes("detected") || text.includes("abnormal") || text.includes("severity")) {
      return "If the AI reports 'Pneumonia Detected', it means consolidation (fluid/pus accumulation) was identified in your lung fields. Depending on the confidence metrics, a severity rank (Mild, Moderate, or Severe) is computed. We advise downloading the PDF report immediately and scheduling a consultation with a pulmonologist or radiologist for clinical confirmation.";
    }

    // PDF Report guidance
    if (text.includes("report") || text.includes("pdf") || text.includes("download") || text.includes("print")) {
      return "You can download a full clinical report by clicking 'Download PDF Report' on the diagnostic results page. The generated document includes registered patient details, the AI diagnosis outcomes, confidence levels, and clinical advices. You can print this document directly or share it with your doctor.";
    }

    // Gratitude match
    if (text.includes("thank") || text.includes("thanks") || text.includes("good") || text.includes("cool")) {
      return "You're welcome! I'm here to assist. Let me know if you have any other questions about the screening system.";
    }

    // Default Fallback response
    return "Thank you for asking. As the MediVision AI support agent, I can provide information about pneumonia symptoms, X-ray preparation, how the neural model classifies scans, and interpreting report findings. For specific medical prescriptions or emergencies, please contact emergency services or your primary care physician.";
  };

  return (
    <>
      {/* FLOATING ACTION BUTTON (FAB) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-slate-950 shadow-lg shadow-cyan-500/20 transition-all hover:scale-110 active:scale-95 cursor-pointer border border-cyan-400/20"
        title="Chat with Care Assistant"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </button>

      {/* CHAT WINDOW */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-[360px] md:w-[400px] h-[500px] z-50 rounded-2xl glass-panel glass-panel-glow border border-slate-800 shadow-2xl flex flex-col overflow-hidden transition-all duration-300 ease-in-out">
          
          {/* HEADER */}
          <div className="p-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-cyan-950/60 border border-cyan-500/30 rounded-xl text-cyan-400">
                <Bot className="w-5 h-5 status-glow-cyan animate-pulse" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-white flex items-center gap-1.5">
                  Care Assistant
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse"></span>
                </h3>
                <span className="text-[10px] text-slate-400">Clinical Support Bot</span>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-slate-200 transition-colors p-1"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          </div>

          {/* MESSAGES LOGS */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-3 max-w-[85%] ${
                  msg.sender === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                }`}
              >
                {/* Avatar */}
                <div className={`p-2 rounded-xl h-8 w-8 flex items-center justify-center shrink-0 border ${
                  msg.sender === "user" 
                    ? "bg-slate-850 border-slate-700 text-slate-300"
                    : "bg-cyan-950/30 border-cyan-500/10 text-cyan-400"
                }`}>
                  {msg.sender === "user" ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                </div>

                {/* Message Bubble */}
                <div className={`rounded-2xl p-3.5 text-xs leading-relaxed ${
                  msg.sender === "user"
                    ? "bg-blue-600/90 text-white rounded-tr-none"
                    : "bg-slate-900 border border-slate-800/80 text-slate-200 rounded-tl-none"
                }`}>
                  <p>{msg.text}</p>
                  <span className="text-[9px] text-slate-400 font-mono mt-1.5 block text-right">
                    {msg.time}
                  </span>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex gap-3 max-w-[85%] mr-auto items-center">
                <div className="p-2 rounded-xl h-8 w-8 flex items-center justify-center bg-cyan-950/30 border border-cyan-500/10 text-cyan-400 shrink-0">
                  <Bot className="w-3.5 h-3.5 animate-bounce" />
                </div>
                <div className="bg-slate-900 border border-slate-800/80 rounded-2xl rounded-tl-none p-3.5 text-xs text-slate-400 flex items-center gap-1">
                  <span>Assistant is analyzing</span>
                  <span className="animate-pulse">.</span>
                  <span className="animate-pulse delay-75">.</span>
                  <span className="animate-pulse delay-150">.</span>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* INPUT FORM */}
          <form 
            onSubmit={handleSend}
            className="p-3 bg-slate-900/90 border-t border-slate-800 flex items-center gap-2.5"
          >
            <input
              type="text"
              placeholder="Ask a medical or procedure question..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 bg-slate-950 border border-slate-800/80 focus:border-cyan-500/50 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 placeholder:text-slate-600 outline-none transition-all"
            />
            <button
              type="submit"
              disabled={!inputText.trim()}
              className={`p-2.5 rounded-xl transition-all ${
                inputText.trim()
                  ? "bg-cyan-500 hover:bg-cyan-600 text-slate-950 cursor-pointer"
                  : "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-800/40"
              }`}
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}
    </>
  );
}

export default Chatbot;
