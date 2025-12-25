import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

function Register() {
  const [email, setEmail] = useState("");
  const [userName, setUserName] = useState(""); 
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const apiBaseUrl = "https://localhost:7148";

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const registerData = {
      email: email,
      userName: userName,
      password: password
    };

    try {
      await axios.post(`${apiBaseUrl}/api/auth/register`, registerData);
      // Başarı durumunda ufak bir bilgilendirme yapıp yönlendirelim
      navigate("/login");
    } catch (err) {
      const msg = err.response?.data || "Kayıt başarısız.";
      if (typeof msg === 'object') {
         // Backend bazen { errors: [...] } döner, bazen direkt string. 
         // Basitçe string'e çevirip gösterelim.
         setError(JSON.stringify(msg));
      } else {
         setError(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 relative overflow-hidden font-sans selection:bg-pink-500 selection:text-white">
      
      {/* --- ARKA PLAN EFEKTLERİ --- */}
      {/* Grid Deseni */}
      <div className="absolute inset-0 h-full w-full bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40 pointer-events-none"></div>
      
      {/* Renkli Işık Topları */}
      <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-pink-600/30 rounded-full blur-[100px] pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-purple-600/30 rounded-full blur-[100px] pointer-events-none animate-pulse"></div>

      {/* --- GLASS KART --- */}
      <div className="relative z-10 w-full max-w-md p-6 mx-4">
        <div className="bg-gray-900/60 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-8 transform transition-all hover:border-white/20">
          
          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="text-4xl font-extrabold bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent mb-2">
              Aramıza Katıl 🚀
            </h2>
            <p className="text-gray-400 text-sm font-medium">Profesyonel portfolyonu oluşturmaya başla.</p>
          </div>

          {/* Hata Mesajı */}
          {error && (
            <div className="mb-6 bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-lg text-sm text-center flex items-center justify-center gap-2 animate-bounce">
               <span className="font-bold">!</span> {error}
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-5">
            
            {/* 1. Kullanıcı Adı */}
            <div className="group">
              <label className="block text-gray-400 text-xs font-bold uppercase tracking-wider mb-2 ml-1">Kullanıcı Adı</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
                  👤
                </div>
                <input 
                  type="text" 
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full bg-gray-800/50 border border-gray-700 text-white pl-10 pr-4 py-3 rounded-xl focus:outline-none focus:border-pink-500 focus:bg-gray-800 transition-all duration-300 placeholder-gray-600"
                  placeholder="kullaniciadi"
                  required
                />
              </div>
            </div>

            {/* 2. Email */}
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
                  className="w-full bg-gray-800/50 border border-gray-700 text-white pl-10 pr-4 py-3 rounded-xl focus:outline-none focus:border-purple-500 focus:bg-gray-800 transition-all duration-300 placeholder-gray-600"
                  placeholder="ornek@email.com"
                  required
                />
              </div>
            </div>

            {/* 3. Şifre */}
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
                  className="w-full bg-gray-800/50 border border-gray-700 text-white pl-10 pr-4 py-3 rounded-xl focus:outline-none focus:border-indigo-500 focus:bg-gray-800 transition-all duration-300 placeholder-gray-600"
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
                transition-all duration-300 transform hover:-translate-y-1 hover:shadow-pink-500/25
                ${loading 
                  ? 'bg-gray-600 cursor-not-allowed opacity-70' 
                  : 'bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 hover:opacity-90'
                }
              `}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                   <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Kayıt Yapılıyor...
                </span>
              ) : "Hesap Oluştur ✨"}
            </button>
          </form>

          {/* Footer Links */}
          <div className="mt-8 text-center border-t border-white/5 pt-6">
            <p className="text-gray-500 text-sm">
              Zaten hesabın var mı?{' '}
              <Link to="/login" className="text-purple-400 hover:text-pink-400 font-bold transition-colors">
                Giriş Yap
              </Link>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Register;