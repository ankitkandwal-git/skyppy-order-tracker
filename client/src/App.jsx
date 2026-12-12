import { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/common/Navbar";
import Sidebar from "./components/common/Sidebar";
import Footer from "./components/common/Footer";
import Loader from "./components/common/Loader";
import { useSocket } from "./hooks/useSocket";
import api from "./services/api";

const AdminPage = lazy(() => import("./pages/AdminPage"));
const CustomerPage = lazy(() => import("./pages/CustomerPage"));
const NotFound = lazy(() => import("./pages/Notfound"));

function App() {
  const { status: socketStatus } = useSocket();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [backendOnline, setBackendOnline] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("skyppy-theme") === "dark";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("skyppy-theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("skyppy-theme", "light");
    }
  }, [darkMode]);

  useEffect(() => {
    api
      .get("/")
      .then(() => setBackendOnline(true))
      .catch(() => setBackendOnline(false));
  }, []);

  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          className:
            "dark:bg-slate-900 dark:text-slate-100 dark:border dark:border-slate-800",
        }}
      />

      <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <Navbar
          onToggleMobileMenu={() => setMobileMenuOpen((v) => !v)}
          darkMode={darkMode}
          onToggleTheme={() => setDarkMode((v) => !v)}
          socketStatus={socketStatus}
          backendOnline={backendOnline}
        />

        <div className="flex flex-1">
          <Sidebar
            collapsed={sidebarCollapsed}
            onToggleCollapse={() => setSidebarCollapsed((v) => !v)}
            mobileOpen={mobileMenuOpen}
            onCloseMobile={() => setMobileMenuOpen(false)}
          />

          <main className="flex-1 overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8">
            <Suspense fallback={<Loader label="Loading view..." />}>
              <Routes>
                <Route path="/" element={<Navigate to="/admin" replace />} />
                <Route path="/admin" element={<AdminPage />} />
                <Route path="/orders/:id" element={<CustomerPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>
        </div>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
