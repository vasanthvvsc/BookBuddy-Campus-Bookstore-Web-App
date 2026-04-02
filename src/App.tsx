import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import HomePage from './pages/HomePage';
import WishlistPage from './pages/WishlistPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import AdminPage from './pages/AdminPage';
import Header from './components/Header';
import Footer from './components/Footer';

const App: React.FC = () => {
  const user = JSON.parse(localStorage.getItem('currentUser') || 'null');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />

      <div style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          <Route
            path="/home"
            element={user ? <HomePage /> : <Navigate to="/" />}
          />

          <Route
            path="/wishlist"
            element={user ? <WishlistPage /> : <Navigate to="/" />}
          />

          <Route
            path="/admin"
            element={
              user?.role === 'admin'
                ? <AdminPage />
                : <Navigate to="/home" />
            }
          />
        </Routes>
      </div>

      <Footer />
    </div>
  );
};

export default App;