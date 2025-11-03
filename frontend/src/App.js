import { useState, useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";
import Dashboard from "@/components/Dashboard";
import Students from "@/components/Students";
import Staff from "@/components/Staff";
import Schedule from "@/components/Schedule";
import Attendance from "@/components/Attendance";
import Payments from "@/components/Payments";
import FinancialAid from "@/components/FinancialAid";
import Contributions from "@/components/Contributions";
import Reports from "@/components/Reports";
import Settings from "@/components/Settings";
import UserGuide from "@/components/UserGuide";
import HifzTracking from "@/components/HifzTracking";
import StudentCards from "@/components/StudentCards";
import PermissionsManagement from "@/components/PermissionsManagement";
import FinancialManagement from "@/components/FinancialManagement";
import Sidebar from "@/components/Sidebar";
import { Toaster } from "@/components/ui/sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  return (
    <div className="App" dir="rtl">
      <BrowserRouter>
        <div className="flex min-h-screen bg-gradient-to-br from-amber-50 via-emerald-50 to-amber-50">
          <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
          <main className="flex-1 p-6 overflow-y-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/students" element={<Students />} />
              <Route path="/staff" element={<Staff />} />
              <Route path="/schedule" element={<Schedule />} />
              <Route path="/attendance" element={<Attendance />} />
              <Route path="/payments" element={<Payments />} />
              <Route path="/financial-aid" element={<FinancialAid />} />
              <Route path="/contributions" element={<Contributions />} />
              <Route path="/hifz-tracking" element={<HifzTracking />} />
              <Route path="/student-cards" element={<StudentCards />} />
              <Route path="/financial-management" element={<FinancialManagement />} />
              <Route path="/permissions" element={<PermissionsManagement />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/guide" element={<UserGuide />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
      <Toaster position="top-center" richColors />
    </div>
  );
}

export default App;
export { API };