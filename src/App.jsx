import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Home, Users, BookOpen, BarChart3, Award, Settings, LogOut } from 'lucide-react';
import classNames from 'classnames';

import Landing from './pages/Landing';
import Login from './pages/Login';
import StudentDashboard from './pages/StudentDashboard';
import StudentTracker from './pages/StudentTracker';
import MentorMatch from './pages/MentorMatch';
import Resources from './pages/Resources';
import VolunteerDashboard from './pages/VolunteerDashboard';
import NgoDashboard from './pages/NgoDashboard';

// Role-based Nav Configuration
const getNavItems = (role) => {
  if (role === 'student') return [
    { path: '/app/student', label: 'My Progress', icon: <Home size={20} /> }
  ];
  if (role === 'mentor') return [
    { path: '/app/mentor', label: 'My Impact', icon: <Award size={20} /> },
    { path: '/app/students', label: 'My Students', icon: <Users size={20} /> },
    { path: '/app/resources', label: 'Resource Library', icon: <BookOpen size={20} /> },
  ];
  if (role === 'admin') return [
    { path: '/app/admin', label: 'NGO Dashboard', icon: <BarChart3 size={20} /> },
    { path: '/app/match', label: 'Mentor Matching', icon: <Users size={20} /> },
  ];
  return [];
};

const Sidebar = ({ role, onLogout }) => {
  const { t } = useTranslation();
  const location = useLocation();
  const navItems = getNavItems(role);

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 bg-bg2/80 backdrop-blur-xl border-r border-border p-6 flex flex-col z-50">
      <Link to="/" className="flex items-center gap-2 mb-10 hover:opacity-80 transition-opacity">
        <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center shadow-[0_0_10px_rgba(16,185,129,0.3)]">
          <span className="text-bg font-bold serif text-lg mt-0.5">V</span>
        </div>
        <h1 className="text-xl font-bold serif text-ink">Vidya<span className="text-accent drop-shadow-[0_0_5px_rgba(16,185,129,0.5)]">Setu</span></h1>
      </Link>

      <nav className="flex-1 flex flex-col gap-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={classNames(
                'flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all group border border-transparent',
                isActive
                  ? 'bg-accent2 text-accent border-accent/20 shadow-[0_2px_10px_rgba(16,185,129,0.1)]'
                  : 'text-muted hover:bg-white/5 hover:text-ink hover:border-white/5'
              )}
            >
              <div className={classNames('transition-colors', isActive ? 'text-accent' : 'text-muted group-hover:text-ink')}>
                {item.icon}
              </div>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto border-t border-border pt-4 flex flex-col gap-2">
        <div className="flex items-center gap-2 px-4 py-2 mb-2 bg-black/20 rounded-lg text-xs font-mono font-bold uppercase tracking-wider border border-white/5 text-muted">
          Role: <span className={role==='student' ? 'text-accent' : role==='admin' ? 'text-blue' : 'text-purple'}>{role}</span>
        </div>
        <button 
          onClick={onLogout}
          className="flex w-full items-center gap-3 px-4 py-3 rounded-lg text-sm text-red hover:bg-red/10 border border-transparent hover:border-red/20 cursor-pointer transition-all"
        >
          <LogOut size={20} />
          Sign Out
        </button>
      </div>
    </aside>
  );
};

const ProtectedRoute = ({ isAllowed, redirectPath = '/login', children }) => {
  if (!isAllowed) {
    return <Navigate to={redirectPath} replace />;
  }
  return children;
};

function App() {
  const [userRole, setUserRole] = useState(null); // 'student', 'mentor', 'admin', or null

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        
        <Route path="/login" element={
          userRole ? (
            <Navigate to={userRole === 'student' ? '/app/student' : userRole === 'mentor' ? '/app/mentor' : '/app/admin'} replace />
          ) : (
            <Login onLogin={(role) => setUserRole(role)} />
          )
        } />

        {/* Protected Dashboard Layout */}
        <Route path="/app/*" element={
          !userRole ? (
            <Navigate to="/login" replace />
          ) : (
            <div className="app-container" style={{ paddingLeft: '256px' }}>
              <Sidebar role={userRole} onLogout={() => setUserRole(null)} />
              <main className="main-content">
                <Routes>
                  {/* STUDENT ROUTES */}
                  <Route path="student" element={
                    <ProtectedRoute isAllowed={userRole === 'student'}><StudentDashboard /></ProtectedRoute>
                  } />
                  
                  {/* MENTOR ROUTES */}
                  <Route path="mentor" element={
                    <ProtectedRoute isAllowed={userRole === 'mentor'}><VolunteerDashboard /></ProtectedRoute>
                  } />
                  <Route path="students" element={
                    <ProtectedRoute isAllowed={userRole === 'mentor'}><StudentTracker /></ProtectedRoute>
                  } />
                  <Route path="resources" element={
                    <ProtectedRoute isAllowed={userRole === 'mentor'}><Resources /></ProtectedRoute>
                  } />

                  {/* ADMIN ROUTES */}
                  <Route path="admin" element={
                    <ProtectedRoute isAllowed={userRole === 'admin'}><NgoDashboard /></ProtectedRoute>
                  } />
                  <Route path="match" element={
                    <ProtectedRoute isAllowed={userRole === 'admin'}><MentorMatch /></ProtectedRoute>
                  } />

                  {/* Fallback internal routing */}
                  <Route path="*" element={
                     <Navigate to={userRole === 'student' ? '/app/student' : userRole === 'mentor' ? '/app/mentor' : '/app/admin'} replace />
                  } />
                </Routes>
              </main>
            </div>
          )
        } />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
