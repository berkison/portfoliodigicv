import { useEffect, useState } from 'react';
import axios from 'axios';

function Footer() {
  const [socials, setSocials] = useState([]);
  const apiBaseUrl = "https://localhost:7148";

  useEffect(() => {
    axios.get(`${apiBaseUrl}/api/Public/GetPortfolio/admin@admin.com`)
      .then(res => {
        const socialData = res.data.socialMedias || res.data.socials || [];
        setSocials(socialData);
      })
      .catch(err => {
        console.error("Footer verisi alınamadı:", err);
        setSocials([]); 
      });
  }, []);

  return (
    // 'relative' ve 'z-10' ekleyerek diğer elementlerin altında kalmasını engelliyoruz
    <footer className="relative z-10 w-full bg-gray-950 text-white pt-16 pb-8 border-t border-white/5 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12 text-center md:text-left">
          {/* Bölüm 1: Marka */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              ModernPortfolio
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
              Teknolojiyi sanatla buluşturuyoruz. Modern, hızlı ve kullanıcı dostu arayüzler.
            </p>
          </div>

          {/* Bölüm 2: Hızlı Linkler (Sosyal Medya) */}
          <div className="flex flex-col items-center md:items-start space-y-4">
            <h4 className="text-lg font-semibold text-gray-200">Bağlantılar</h4>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              {socials && Array.isArray(socials) && socials.length > 0 ? (
                socials.map((s) => (
                  <a 
                    key={s.id} 
                    href={s.url.startsWith('http') ? s.url : `https://${s.url}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2 text-gray-400 hover:text-white transition-all duration-300"
                  >
                    {/* Basit bir nokta ikonu veya varsa ikon eklenebilir */}
                    <span className="w-2 h-2 rounded-full bg-blue-500 group-hover:animate-pulse"></span>
                    <span className="text-sm font-medium group-hover:translate-x-1 transition-transform">
                      {s.platformName}
                    </span>
                  </a>
                ))
              ) : (
                <span className="text-gray-600 text-sm italic">Sosyal medya verisi yok.</span>
              )}
            </div>
          </div>

          {/* Bölüm 3: Bülten / İletişim */}
          <div className="flex flex-col items-center md:items-start space-y-4">
            <h4 className="text-lg font-semibold text-gray-200">Teknoloji</h4>
            <p className="text-gray-500 text-xs">
              Bu proje React, Tailwind CSS ve .NET Core Web API kullanılarak geliştirilmiştir.
            </p>
            <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
          </div>
        </div>

        {/* Alt Çizgi ve Copyright */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm text-center md:text-left">
            © {new Date().getFullYear()} Tüm hakları saklıdır.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
             <span className="hover:text-gray-300 cursor-pointer transition">Gizlilik</span>
             <span className="hover:text-gray-300 cursor-pointer transition">Kullanım Şartları</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;