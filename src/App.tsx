import React, { useState, useEffect } from 'react';
import API from './api';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { LoginPage } from './components/auth/LoginPage';
import { RegisterPage } from './components/auth/RegisterPage';
import { HomePage } from './components/home/HomePage';
import { Dashboard } from './components/dashboard/Dashboard';
import { ListingPage } from './components/listings/ListingPage';
import { SearchResults } from './components/search/SearchResults';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { AdminProfilePage } from './components/admin/AdminProfilePage'; // Import the new AdminProfilePage
import { ChatPage } from './components/chat/ChatPage';
import { ProfileEditPage } from './components/admin/ProfileEditPage'; // Import the new ProfileEditPage

type User = {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'renter' | 'admin';
};

function AppContent() {
  const [user, setUser] = useState<User | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const { data } = await API.get('/auth/me');
          setUser(data);
          if (data.role === 'admin') {
            navigate('/admin');
          } else {
            navigate('/home');
          }
        } catch (error) {
          console.error(error);
          localStorage.removeItem('token');
          navigate('/login');
        } finally {
          setLoading(false);
        }
      } else {
        setLoading(false);
        navigate('/login');
      }
    };
    fetchUser();
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    if (userData.role === 'admin') {
      navigate('/admin');
    } else {
      navigate('/home');
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('token');
    navigate('/login');
  };

  const navigateTo = (path: string) => {
    navigate(path);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    navigate('/search');
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <Routes>
      <Route path="/login" element={<LoginPage onLogin={handleLogin} onNavigateToRegister={() => navigateTo('/register')} />} />
      <Route path="/register" element={<RegisterPage onRegister={handleLogin} onNavigateToLogin={() => navigateTo('/login')} />} />
      
      {user ? (
        <>
          <Route path="/home" element={<HomePage user={user} onNavigate={navigateTo} onSearch={handleSearch} onLogout={handleLogout} />} />
          <Route path="/dashboard" element={<Dashboard user={user} onNavigate={navigateTo} onLogout={handleLogout} />} />
          <Route path="/listing" element={<ListingPage user={user} onNavigate={navigateTo} onLogout={handleLogout} />} />
          <Route path="/search" element={<SearchResults user={user} searchQuery={searchQuery} onNavigate={navigateTo} onLogout={handleLogout} />} />
          <Route path="/chat" element={<ChatPage user={user} onNavigate={navigateTo} onLogout={handleLogout} />} />
          <Route path="/profile" element={<AdminProfilePage user={user} onLogout={handleLogout} />} /> {/* Use AdminProfilePage */}
          <Route path="/profile/edit" element={<ProfileEditPage user={user} onNavigate={navigateTo} onLogout={handleLogout} />} /> {/* New edit profile route */}
          {user.role === 'admin' && (
            <Route path="/admin" element={<AdminDashboard user={user} onNavigate={navigateTo} handleLogout={handleLogout} />} />
          )}
          <Route path="*" element={<HomePage user={user} onNavigate={navigateTo} onSearch={handleSearch} onLogout={handleLogout} />} />
        </>
      ) : (
        <Route path="*" element={<LoginPage onLogin={handleLogin} onNavigateToRegister={() => navigateTo('/register')} />} />
      )}
    </Routes>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
