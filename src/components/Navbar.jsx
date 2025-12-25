import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

function Navbar() {
  const token = localStorage.getItem("userToken");
  const role = localStorage.getItem("userRole");
  const userName = localStorage.getItem("userName"); // <--- KULLANICI ADINI ALDIK

  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 w-full border-b border-white/10 bg-gray-900/80 backdrop-blur-md transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent hover:opacity-80 transition-opacity">
            DigiCV
          </Link>

          {/* Desktop Linkleri */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-gray-300 hover:text-white hover:scale-105 transition-all text-sm font-medium">Ana Sayfa</Link>
            
            {token ? (
              <>
                <Link to="/dashboard" className="text-gray-300 hover:text-blue-400 transition-colors text-sm font-medium">
                  Profilim
                </Link>

                {role === "Admin" && (
                  <Link to="/admin" className="text-red-400 hover:text-red-300 border border-red-500/30 bg-red-500/10 px-3 py-1 rounded text-sm font-bold transition-all hover:bg-red-500/20">
                    Sistem Yönetimi 🛡️
                  </Link>
                )}

                {/* PROFİL YERİNE PORTFOLYO ÖNİZLEME (Artık beyaz sayfa açmaz) */}
                {userName && (
                  <Link 
                    to={`/u/${userName}`} 
                    target="_blank" 
                    className="text-gray-300 hover:text-purple-400 transition-colors text-sm font-medium"
                  >
                    Portfolyom (Önizle)
                  </Link>
                )}

                <button 
                  onClick={handleLogout} 
                  className="bg-red-500/10 text-red-500 px-4 py-2 rounded-full border border-red-500/20 hover:bg-red-600 hover:text-white hover:border-transparent transition-all duration-300 text-sm font-medium"
                >
                  Çıkış Yap
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Giriş Yap</Link>
                <Link to="/register" className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-2 rounded-full hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 text-sm font-medium transform hover:-translate-y-0.5">
                  Kayıt Ol
                </Link>
              </>
            )}
          </div>

          {/* Mobil Menü Butonu */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300 hover:text-white focus:outline-none">
              {isOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobil Açılır Menü */}
      {isOpen && (
        <div className="md:hidden bg-gray-900 border-b border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-center">
            <Link to="/" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-white hover:bg-white/5 rounded-md w-full text-center">Ana Sayfa</Link>
            
            {token ? (
              <>
                <Link to="/dashboard" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-blue-400 hover:bg-white/5 rounded-md w-full text-center">
                  Panelim
                </Link>

                {role === "Admin" && (
                   <Link to="/admin" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-bold text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-md w-full text-center border border-red-500/20 my-1">
                     Sistem Yönetimi 🛡️
                   </Link>
                )}

                {/* MOBİL PORTFOLYO LİNKİ */}
                {userName && (
                  <Link 
                    to={`/u/${userName}`} 
                    target="_blank"
                    onClick={() => setIsOpen(false)} 
                    className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-purple-400 hover:bg-white/5 rounded-md w-full text-center"
                  >
                    Portfolyom (Önizle)
                  </Link>
                )}
                
                <button 
                  onClick={handleLogout} 
                  className="w-full mt-2 bg-red-500/10 text-red-500 px-3 py-2 rounded-md border border-red-500/20 hover:bg-red-600 hover:text-white transition-all"
                >
                  Çıkış Yap
                </button>
              </>
            ) : (
              <div className="flex flex-col gap-2 w-full mt-2 px-3">
                <Link to="/login" onClick={() => setIsOpen(false)} className="w-full text-center py-2 text-gray-300 hover:text-white border border-white/10 rounded-md">Giriş Yap</Link>
                <Link to="/register" onClick={() => setIsOpen(false)} className="w-full text-center py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Kayıt Ol</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;