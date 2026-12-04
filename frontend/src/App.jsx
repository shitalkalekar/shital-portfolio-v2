import { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/public/Home.jsx";

const NotFound = lazy(() => import("./pages/NotFound.jsx"));
const AdminLogin = lazy(() => import("./pages/admin/AdminLogin.jsx"));
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard.jsx"));
const ProtectedRoute = lazy(() => import("./components/ProtectedRoute.jsx"));
const AdminLayout = lazy(() => import("./layouts/admin/AdminLayout.jsx"));
const ProfileManagement = lazy(() => import("./pages/admin/ProfileManagement.jsx"));
const ProjectManagement = lazy(() => import("./pages/admin/ProjectManagement.jsx"));
const SkillManagement = lazy(() => import("./pages/admin/SkillManagement.jsx"));
const ExperienceManagement = lazy(() => import("./pages/admin/ExperienceManagement.jsx"));
const EducationManagement = lazy(() => import("./pages/admin/EducationManagement.jsx"));
const CertificationManagement = lazy(() => import("./pages/admin/CertificationManagement.jsx"));
const MessageManagement = lazy(() => import("./pages/admin/MessageManagement.jsx"));

const RouteFallback = () => (
  <div className="flex min-h-screen items-center justify-center bg-white text-sm text-gray-500 dark:bg-[#0f111a] dark:text-gray-400">
    Loading...
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          {/* Public */}
          <Route path="/" element={<Home />} />

          {/* Admin Login */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin-login" element={<AdminLogin />} />

          {/* Protected Admin Area */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AdminLayout />}>
              <Route path="/admin/dashboard" element={<AdminDashboard />} />

              <Route path="/admin/profile" element={<ProfileManagement />} />

              <Route path="/admin/projects" element={<ProjectManagement />} />

              <Route path="/admin/skills" element={<SkillManagement />} />

              <Route
                path="/admin/experience"
                element={<ExperienceManagement />}
              />

              <Route path="/admin/education" element={<EducationManagement />} />

              <Route
                path="/admin/certifications"
                element={<CertificationManagement />}
              />

              <Route path="/admin/messages" element={<MessageManagement />} />
            </Route>
          </Route>

          {/* Fallback */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
