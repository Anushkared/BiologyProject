import { ClipLoader } from "react-spinners";

function Loader() {
  return (
    <div className="flex flex-col items-center mt-6">
      <ClipLoader size={50} color="#06b6d4" />
      <p className="text-cyan-400 mt-4">
        Analyzing X-ray...
      </p>
    </div>
  );
}

export default Loader;