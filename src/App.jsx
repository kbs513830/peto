import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Home, Heart, Calendar, Users, Settings, Plus, Bell, ChevronLeft, MoreHorizontal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Pages (will be moved to separate files later)
import HomePage from './pages/HomePage';
import FamilyCarePage from './pages/FamilyCarePage';
import TodoDetailPage from './pages/TodoDetailPage';
import HospitalPrepPage from './pages/HospitalPrepPage';
import HealthRecordPage from './pages/HealthRecordPage';
import HospitalSummaryPage from './pages/HospitalSummaryPage';
import PetRegistrationPage from './pages/PetRegistrationPage';
import PremiumPage from './pages/PremiumPage';

import './index.css';

const Navigation = () => {
  const location = useLocation();
  
  const navItems = [
    { path: '/', icon: Home, label: '홈' },
    { path: '/health', icon: Heart, label: '건강' },
    { path: '/family', icon: Users, label: '가족' },
    { path: '/premium', icon: Bell, label: '알림' },
  ];

  // Hide nav on specific pages if needed
  const hideNavPaths = ['/register'];
  if (hideNavPaths.includes(location.pathname)) return null;

  return (
    <nav className="floating-dock">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <Link key={item.path} to={item.path} className={`nav-item ${isActive ? 'active' : ''}`}>
            <item.icon className="icon" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};

function App() {
  return (
    <Router>
      <div className="app-container">
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/family" element={<FamilyCarePage />} />
            <Route path="/todo/:id" element={<TodoDetailPage />} />
            <Route path="/hospital-prep" element={<HospitalPrepPage />} />
            <Route path="/health" element={<HealthRecordPage />} />
            <Route path="/hospital-summary" element={<HospitalSummaryPage />} />
            <Route path="/register" element={<PetRegistrationPage />} />
            <Route path="/premium" element={<PremiumPage />} />
          </Routes>
        </AnimatePresence>
        <Navigation />
      </div>
    </Router>
  );
}

export default App;
