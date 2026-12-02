import { Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "./components/DashboardLayout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import LaboratoryRules from "./pages/student/LaboratoryRules";
import StudentDashboard from "./pages/student/StudentDashboard";
import Simulations from "./pages/student/Simulations";
import TakeSimulation from "./pages/student/TakeSimulation";
import Result from "./pages/student/Result";
import LecturerDashboard from "./pages/lecturer/LecturerDashboard";
import CreatePractical from "./pages/lecturer/CreatePractical";
import Practicals from "./pages/lecturer/Practicals";
import Questions from "./pages/lecturer/Questions";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<DashboardLayout role="student" />}>
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/student/laboratory-rules" element={<LaboratoryRules />} />
        <Route path="/student/simulations" element={<Simulations />} />
        <Route path="/student/simulations/:practicalId" element={<TakeSimulation />} />
        <Route path="/student/simulations/:simulationId/result" element={<Result />} />
      </Route>

      <Route element={<DashboardLayout role="lecturer" />}>
        <Route path="/lecturer" element={<LecturerDashboard />} />
        <Route path="/lecturer/practicals" element={<Practicals />} />
        <Route path="/lecturer/practicals/create" element={<CreatePractical />} />
        <Route path="/lecturer/practicals/:practicalId/questions" element={<Questions />} />
      </Route>
    </Routes>
  );
}

export default App;