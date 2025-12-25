import { BrowserRouter, Routes, Route } from 'react-router-dom';

// --- LAYOUTS (DÜZENLER) ---
import MainLayout from './components/MainLayout';        // Navbar + Footer
import DashboardLayout from './layouts/DashboardLayout'; // Diğer admin sayfaları için

// --- PAGES (SAYFALAR) ---
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import UserPortfolio from './pages/UserPortfolio';
import Dashboard from './pages/Dashboard';
import SystemAdmin from './pages/SystemAdmin';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        {/* HALKA AÇIK SAYFALAR */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/u/:username" element={<UserPortfolio />} />
        </Route>

        {/* DASHBOARD (Profil artık bunun içinde bir Tab) */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* DİĞER YÖNETİM SAYFALARI */}
        <Route element={<DashboardLayout />}>
          <Route path="/system-admin" element={<SystemAdmin />} />
        </Route>



      </Routes>
    </BrowserRouter>
  );
}

export default App;