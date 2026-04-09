import { Routes, Route } from "react-router-dom";
import Home from "./pages/home/Home";
import "./index.css";
import Report from "./components/report/Report";
import AllReports from "./pages/allreports/AllReports";
import LocalAlerts from "./pages/localAlerts/LocalAlerts";
import Help from "./pages/help/Help";
import Auth from "./pages/auth/Auth";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/report" element={<Report />} />
      <Route path="/allreports" element={<AllReports />} />
      <Route path="/localalerts" element={<LocalAlerts />} />
      <Route path="/help" element={<Help />} />
      <Route path="/auth" element={<Auth />} />
    </Routes>
  );
}

export default App;
