import { Routes, Route, Navigate } from 'react-router-dom'
import Dashboard from './pages/Dashboard.jsx'
import GroupPage from './pages/GroupPage.jsx'
import SettleUpPage from './pages/SettleUpPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import GroupsPage from './pages/GroupsPage.jsx'
import CreateGroupPage from './pages/CreateGroupPage.jsx'
import AllExpensesPage from './pages/AllExpensesPage.jsx'
import './App.css'
import { useAuth } from './context/AuthContext.jsx'

const PrivateRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
      <Route path="/groups" element={<PrivateRoute><GroupsPage /></PrivateRoute>} />
      <Route path="/groups/create" element={<PrivateRoute><CreateGroupPage /></PrivateRoute>} />
      <Route path="/groups/:id" element={<PrivateRoute><GroupPage /></PrivateRoute>} />
      <Route path="/expenses" element={<PrivateRoute><AllExpensesPage /></PrivateRoute>} />
      <Route path="/settle" element={<PrivateRoute><SettleUpPage /></PrivateRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
