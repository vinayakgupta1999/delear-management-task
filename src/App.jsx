import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { DealerProvider } from './contexts/DealerContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { DealerList } from './components/DealerList';
import { DealerForm } from './components/DealerForm';
import { Analytics } from './components/Analytics';
import { Settings } from './components/Settings';
import { Login } from './components/Login';
import { Register } from './components/Register';
import './App.css';

// Protected Route Component with Layout
const ProtectedLayout = ({ isAuthenticated, userEmail, handleLogout, isMobileOpen, setIsMobileOpen }) => {
  const location = useLocation();
  const navigate = useNavigate();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }
  
  // Determine active menu from current path
  const getActiveMenuFromPath = () => {
    const path = location.pathname;
    if (path.includes('/dashboard')) return 'dashboard';
    if (path.includes('/analytics')) return 'analytics';
    if (path.includes('/dealers')) return 'dealers';
    if (path.includes('/add-dealer')) return 'form';
    if (path.includes('/edit-dealer')) return 'form';
    if (path.includes('/settings')) return 'settings';
    return 'dashboard';
  };

  const activeMenu = getActiveMenuFromPath();

  const handleMenuClick = (menuId, path) => {
    navigate(path);
    if (isMobileOpen) {
      setIsMobileOpen(false);
    }
  };

  return (
    <DealerProvider>
      <div className="app-container">
        <Sidebar 
          activeMenu={activeMenu}
          isMobileOpen={isMobileOpen}
          setIsMobileOpen={setIsMobileOpen}
          onMenuClick={handleMenuClick}
        />
        <div className="main-content">
          <Header 
            onMenuToggle={() => setIsMobileOpen(!isMobileOpen)}
            userEmail={userEmail}
            onLogout={handleLogout}
          />
          <main className="content-area">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/dealers" element={<DealerList />} />
              <Route path="/add-dealer" element={<DealerForm />} />
              <Route path="/edit-dealer/:id" element={<DealerForm />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </main>
        </div>
      </div>
    </DealerProvider>
  );
};

// Protected Route Component
const ProtectedRoute = ({ isAuthenticated, children }) => {
  return isAuthenticated ? children : <Navigate to="/login" />;
};

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [userEmail, setUserEmail] = useState('');
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const savedEmail = localStorage.getItem('userEmail');
    if (savedEmail) {
      setIsAuthenticated(true);
      setUserEmail(savedEmail);
    }

    // Apply saved theme settings on app load
    const savedTheme = localStorage.getItem('theme') || 'light';
    const savedFontSize = localStorage.getItem('fontSize') || 'medium';
    applyTheme(savedTheme, savedFontSize);
  }, []);

  const applyTheme = (theme, fontSize) => {
    // Apply font size
    const root = document.documentElement;
    let fontScale = 1;
    
    switch (fontSize) {
      case 'small':
        fontScale = 0.9;
        break;
      case 'medium':
        fontScale = 1;
        break;
      case 'large':
        fontScale = 1.1;
        break;
      default:
        fontScale = 1;
    }
    
    root.style.setProperty('--font-scale', fontScale);
    
    // Apply theme
    if (theme === 'dark') {
      document.body.classList.add('dark-theme');
      document.body.classList.remove('light-theme');
    } else if (theme === 'light') {
      document.body.classList.add('light-theme');
      document.body.classList.remove('dark-theme');
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (prefersDark) {
        document.body.classList.add('dark-theme');
        document.body.classList.remove('light-theme');
      } else {
        document.body.classList.add('light-theme');
        document.body.classList.remove('dark-theme');
      }
    }
  };

  const handleLoginSuccess = (email) => {
    setUserEmail(email);
    setIsAuthenticated(true);
  };

  const handleRegisterSuccess = (email) => {
    setUserEmail(email);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    localStorage.removeItem('userCompany');
    setIsAuthenticated(false);
    setUserEmail('');
    setAuthMode('login');
  };

  return (
    <Router>
      <Routes>
        <Route 
          path="/login" 
          element={
            isAuthenticated ? (
              <Navigate to="/dashboard" />
            ) : (
              <Login 
                onLoginSuccess={handleLoginSuccess}
                onSwitchToRegister={() => setAuthMode('register')}
              />
            )
          } 
        />
        <Route 
          path="/register" 
          element={
            isAuthenticated ? (
              <Navigate to="/dashboard" />
            ) : (
              <Register 
                onRegisterSuccess={handleRegisterSuccess}
                onSwitchToLogin={() => setAuthMode('login')}
              />
            )
          } 
        />
        <Route
          path="/*"
          element={
            <ProtectedLayout 
              isAuthenticated={isAuthenticated}
              isMobileOpen={isMobileOpen}
              setIsMobileOpen={setIsMobileOpen}
              userEmail={userEmail}
              handleLogout={handleLogout}
            />
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
