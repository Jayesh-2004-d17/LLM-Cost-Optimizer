import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import PublicReport from './pages/PublicReport';
import Results from './pages/Results';
import WorkloadInput from './pages/WorkloadInput';
import BackendTest from './components/BackendTest';


function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <Navbar />
        <main className="flex-1">
          <BackendTest/>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/workload" element={<WorkloadInput />} />
            <Route path="/results" element={<Results />} />
            <Route path="/report" element={<PublicReport />} />
            <Route path="/report/:reportId" element={<PublicReport />} />
            <Route path="*" element={<Navigate to="/" replace />} />
            
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
