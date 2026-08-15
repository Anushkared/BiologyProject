import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import PatientForm from "./pages/PatientForm";
import UploadPage from "./pages/UploadPage";
import ResultPage from "./pages/ResultPage";
import Chatbot from "./components/Chatbot";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/patient" element={<PatientForm />} />
        <Route path="/upload" element={<UploadPage />} />
        <Route path="/result" element={<ResultPage />} />
      </Routes>
      <Chatbot />
    </BrowserRouter>
  );
}