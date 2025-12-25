import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";

function Home() {
  // --- STATE'LER ---
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // --- PARTICLES AYARLARI ---
  const particlesInit = useCallback(async engine => await loadSlim(engine), []);
  const particlesOptions = {
    background: { color: { value: "#111827" } }, 
    fpsLimit: 120,
    interactivity: { events: { onHover: { enable: true, mode: "repulse" }, resize: true } },
    particles: {
      color: { value: "#ffffff" },
      links: { color: "#ffffff", distance: 150, enable: true, opacity: 0.1, width: 1 },
      move: { enable: true, speed: 1 },
      number: { density: { enable: true, area: 800 }, value: 80 },
      opacity: { value: 0.3 },
      shape: { type: "circle" },
      size: { value: { min: 1, max: 3 } },
    },
    detectRetina: true,
  };

  // --- FARE TAKİBİ ---
  useEffect(() => {
    const updateMouse = ev => setMousePosition({ x: ev.clientX, y: ev.clientY });
    window.addEventListener('mousemove', updateMouse);
    return () => window.removeEventListener('mousemove', updateMouse);
  }, []);

  return (
    <div className="relative min-h-screen bg-gray-900 text-gray-100 font-sans overflow-hidden flex flex-col justify-center">
      
      {/* --- ARKA PLAN EFEKTLERİ --- */}
      <Particles id="tsparticles" init={particlesInit} options={particlesOptions} className="absolute inset-0 z-0" />
      <div className="pointer-events-none fixed w-96 h-96 rounded-full bg-blue-500/20 blur-3xl z-10 transition-transform duration-75 ease-out"
           style={{ left: mousePosition.x, top: mousePosition.y, transform: 'translate(-50%, -50%)' }} />

      {/* --- İÇERİK --- */}
      <div className="relative z-20 container mx-auto px-4 space-y-24 py-16">

        {/* 1. HERO BÖLÜMÜ */}
        <section className="text-center animate-fade-in-up max-w-4xl mx-auto">
          <div className="inline-block mb-4 px-4 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-semibold tracking-wide uppercase">
             Kariyerini Dijitalleştir
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight leading-tight">
            Kişisel Bilgilerini Gir <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500">Profesyonel CV</span> Oluştur
          </h1>
          
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Sadece bilgilerini girerek saniyeler içinde modern bir portfolyo sitesine sahip ol. Adına özel web adresiyle yeteneklerini dünyaya sun.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/register" className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl font-bold text-lg shadow-lg shadow-blue-500/25 transform hover:scale-105 transition-all">
              Hemen Başla
            </Link>
            <Link to="/login" className="w-full sm:w-auto px-8 py-4 bg-gray-800 hover:bg-gray-700 text-white border border-gray-700 rounded-xl font-bold text-lg transition-all">
              Giriş Yap
            </Link>
          </div>
        </section>

        {/* 2. ÖZELLİKLER */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Özellik 1 */}
            <div className="bg-gray-800/40 backdrop-blur-md p-8 rounded-2xl border border-white/5 hover:border-blue-500/50 transition-all group">
                <div className="w-14 h-14 bg-blue-500/20 rounded-xl flex items-center justify-center text-2xl font-bold text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                    1
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">Bilgilerini Gir</h3>
                <p className="text-gray-400 leading-relaxed">
                    Eğitim, deneyim ve yeteneklerini kolay arayüzümüz üzerinden sisteme ekle. Kodlama bilgisine gerek yok.
                </p>
            </div>

            {/* Özellik 2 */}
            <div className="bg-gray-800/40 backdrop-blur-md p-8 rounded-2xl border border-white/5 hover:border-purple-500/50 transition-all group">
                <div className="w-14 h-14 bg-purple-500/20 rounded-xl flex items-center justify-center text-2xl font-bold text-purple-400 mb-6 group-hover:scale-110 transition-transform">
                    2
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">Anında CV Oluştur</h3>
                <p className="text-gray-400 leading-relaxed">
                    Girdiğin bilgilerle otomatik olarak modern ve mobil uyumlu bir özgeçmiş sayfası oluşturulur.
                </p>
            </div>

            {/* Özellik 3 */}
            <div className="bg-gray-800/40 backdrop-blur-md p-8 rounded-2xl border border-white/5 hover:border-pink-500/50 transition-all group">
                <div className="w-14 h-14 bg-pink-500/20 rounded-xl flex items-center justify-center text-2xl font-bold text-pink-400 mb-6 group-hover:scale-110 transition-transform">
                    3
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">Adına Özel Link Al</h3>
                <p className="text-gray-400 leading-relaxed">
                    Sana özel tanımlanan <code>/u/kullaniciadi</code> uzantılı linki LinkedIn profilinde veya başvurularında paylaş.
                </p>
            </div>
        </section>

        {/* 3. TEKNOLOJİ STACK */}
        <section className="text-center pt-10 border-t border-white/5">
            <p className="text-gray-500 text-sm font-semibold uppercase tracking-widest mb-6">
                Güçlü Altyapı
            </p>
            <div className="flex flex-wrap justify-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                <span className="text-xl font-bold text-[#61DAFB]">React</span>
                <span className="text-xl font-bold text-[#38B2AC]">Tailwind CSS</span>
                <span className="text-xl font-bold text-[#512BD4]">.NET 8</span>
                <span className="text-xl font-bold text-[#F29111]">SQL Server</span>
            </div>
        </section>

      </div>
    </div>
  );
}

export default Home;