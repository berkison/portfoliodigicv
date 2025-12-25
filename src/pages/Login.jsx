import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(""); 
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const apiBaseUrl = "https://localhost:7148";

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(""); 
    setLoading(true);

    const loginData = {
      email: email,
      password: password
    };

    try {
      const response = await axios.post(`${apiBaseUrl}/api/auth/login`, loginData);
      
      localStorage.setItem("userToken", response.data.token);
      localStorage.setItem("userRole", response.data.role);
      localStorage.setItem("userId", response.data.userId);
      const safeUserName = response.data.userName || response.data.email;
      localStorage.setItem("userName", safeUserName);
      localStorage.setItem("userEmail", response.data.email);

      // Alert yerine modern UI'da genellikle toast kullanılır ama şimdilik alert kalsın
      // alert("Giriş başarılı!"); 
      
      navigate("/"); 
    } catch (err) {
      console.error("Giriş hatası:", err.response?.data);
      setError("Giriş başarısız. Bilgilerinizi kontrol edin.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 relative overflow-hidden font-sans selection:bg-purple-500 selection:text-white">
      
      {/* --- ARKA PLAN EFEKTLERİ (Cyberpunk / Modern Hava) --- */}
      
      {/* 1. Tech Grid Deseni */}
      <div className="absolute inset-0 h-full w-full bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40 pointer-events-none"></div>
      
      {/* 2. Renkli Işık Topları (Blur Efektli) */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-600/30 rounded-full blur-[100px] pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-blue-600/30 rounded-full blur-[100px] pointer-events-none animate-pulse"></div>

      {/* --- ANA KART (GLASSMORPHISM) --- */}
      <div className="relative z-10 w-full max-w-md p-8 mx-4">
        <div className="bg-gray-900/60 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-8 transform transition-all hover:scale-[1.01] hover:border-white/20">
          
          {/* Başlık */}
          <div className="text-center mb-10">
            <h2 className="text-4xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-2">
              Hoş Geldiniz
            </h2>
            <p className="text-gray-400 text-sm font-medium">Panelinize erişmek için giriş yapın.</p>
          </div>

          {/* Hata Mesajı */}
          {error && (
            <div className="mb-6 bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-lg text-sm text-center flex items-center justify-center gap-2 animate-bounce">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-6">
            
            {/* Email Input */}
            <div className="group">
              <label className="block text-gray-400 text-xs font-bold uppercase tracking-wider mb-2 ml-1">Email Adresi</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
                  📧
                </div>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-gray-800/50 border border-gray-700 text-white pl-10 pr-4 py-3 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-gray-800 transition-all duration-300 placeholder-gray-600"
                  placeholder="admin@example.com"
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="group">
              <label className="block text-gray-400 text-xs font-bold uppercase tracking-wider mb-2 ml-1">Şifre</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
                  🔒
                </div>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-gray-800/50 border border-gray-700 text-white pl-10 pr-4 py-3 rounded-xl focus:outline-none focus:border-purple-500 focus:bg-gray-800 transition-all duration-300 placeholder-gray-600"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              disabled={loading}
              className={`
                w-full py-4 rounded-xl font-bold text-white text-lg tracking-wide shadow-lg
                transition-all duration-300 transform hover:-translate-y-1 hover:shadow-blue-500/25
                ${loading 
                  ? 'bg-gray-600 cursor-not-allowed opacity-70' 
                  : 'bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:opacity-90'
                }
              `}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Giriş Yapılıyor...
                </span>
              ) : "Giriş Yap →"}
            </button>
          </form>

          {/* Footer Link */}
          <div className="mt-8 text-center border-t border-white/5 pt-6">
            <p className="text-gray-500 text-sm">
              Hesabınız yok mu?{' '}
              <Link to="/register" className="text-blue-400 hover:text-purple-400 font-bold transition-colors">
                Kayıt Olun
              </Link>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Login;