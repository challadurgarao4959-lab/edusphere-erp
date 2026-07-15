import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppThemeProvider } from './context/ThemeContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { Dashboard } from './pages/Dashboard';
import { Academics } from './pages/Academics';
import { Faculty } from './pages/Faculty';
import { Students } from './pages/Students';
import { Attendance } from './pages/Attendance';
import { Fees } from './pages/Fees';
import { Exams } from './pages/Exams';
import { Campus } from './pages/Campus';

function App() {
  return (
    <Router>
      <AppThemeProvider>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route 
              path="/*" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <Routes>
                      <Route path="/" element={<Dashboard />} />
                      <Route path="/academics" element={<Academics />} />
                      <Route path="/faculty" element={<Faculty />} />
                      <Route path="/students" element={<Students />} />
                      <Route path="/attendance" element={<Attendance />} />
                      <Route path="/fees" element={<Fees />} />
                      <Route path="/exams" element={<Exams />} />
                      <Route path="/campus" element={<Campus />} />
                      <Route path="*" element={<Dashboard />} />
                    </Routes>
                  </Layout>
                </ProtectedRoute>
              } 
            />
          </Routes>
        </AuthProvider>
      </AppThemeProvider>
    </Router>
  );
}

export default App;
