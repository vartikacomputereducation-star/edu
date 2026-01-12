import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Courses from './pages/Courses';
import Gallery from './pages/Gallery';
import CertificateVerification from './pages/CertificateVerification';
import StudentLogin from './pages/StudentLogin';
import StudentDashboard from './pages/StudentDashboard';
import Admin from './pages/Admin';

// Wrapper to conditionally render header/footer
const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // We can choose to hide header/footer on specific pages if needed
  const isFullScreen = false; 

  return (
    <div className="flex flex-col min-h-screen">
      {!isFullScreen && <Header />}
      <main className="flex-grow">
        {children}
      </main>
      {!isFullScreen && <Footer />}
    </div>
  );
};

// Component to handle the ?admin=true requirement
const AdminParamHandler: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    if (searchParams.get('admin') === 'true') {
      navigate('/admin');
    }
  }, [location, navigate]);

  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <AdminParamHandler />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/verification" element={<CertificateVerification />} />
          <Route path="/student-login" element={<StudentLogin />} />
          <Route path="/student-dashboard" element={<StudentDashboard />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;