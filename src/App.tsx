import React from 'react';
import { ConfigProvider } from 'antd';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Logistics } from './pages/Logistics';
import { Procurement } from './pages/Procurement';
import { Maintenance } from './pages/Maintenance';
import { Warehouse } from './pages/Warehouse';
import { Director } from './pages/Director';
import { Admin } from './pages/Admin';
import { ProtectedRoute } from './components/ProtectedRoute';
import 'antd/dist/reset.css';

const theme = {
  token: {
    colorPrimary: '#1890ff',
    borderRadius: 6,
  },
};

function App() {
  return (
    <ConfigProvider theme={theme}>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/*" element={
              <ProtectedRoute>
                <Layout>
                  <Routes>
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/logistics" element={<Logistics />} />
                    <Route path="/procurement" element={<Procurement />} />
                    <Route path="/maintenance" element={<Maintenance />} />
                    <Route path="/warehouse" element={<Warehouse />} />
                    <Route path="/director" element={<Director />} />
                    <Route path="/admin" element={<Admin />} />
                  </Routes>
                </Layout>
              </ProtectedRoute>
            } />
          </Routes>
        </Router>
      </AuthProvider>
    </ConfigProvider>
  );
}

export default App;
