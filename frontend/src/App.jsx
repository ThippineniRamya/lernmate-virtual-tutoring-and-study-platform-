import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import Profiles from './components/Profiles';
import Sessions from './components/Sessions';
import Resources from './components/Resources';
import Chat from './components/Chat';
import AIChat from './components/AIChat';
import Login from './components/Login';
import LottieAnimation from './components/LottieAnimation';
import { AuthProvider, useAuth } from './context/AuthContext';
import './App.css';
import VideoCall from './components/VideoSession';

function AppContent() {
  const { user } = useAuth();

  if (!user) {
    return <Login />;
  }

  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profiles" element={<Profiles />} />
          <Route path="/sessions" element={<Sessions />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/ai-chat" element={<AIChat />} />
          <Route path="/lottie" element={<LottieAnimation />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;







