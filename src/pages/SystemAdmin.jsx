// src/pages/SystemAdmin.jsx
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function SystemAdmin() {
  const navigate = useNavigate();
  const [role, setRole] = useState("");

  useEffect(() => {
    // LocalStorage'dan rolü kontrol et
    const userRole = localStorage.getItem("userRole"); // Login'de bunu kaydetmiştik
    setRole(userRole);

    // Eğer rolü Admin değilse ana sayfaya veya panele at
    // Not: "Admin" backend'den gelen rol stringiyle birebir aynı olmalı (büyük/küçük harf duyarlı)
    if (userRole !== "Admin") {
      alert("Bu alana erişim yetkiniz yok! ⛔");
      navigate("/dashboard"); 
    }
  }, [navigate]);

  if (role !== "Admin") return null; // Yetkisizse boş ekran göster (redirect olana kadar)

  return (
    <div className="min-h-screen bg-red-900/20 text-white p-10">
      <h1 className="text-4xl font-bold text-red-500 mb-4">Sistem Yöneticisi Paneli 🛡️</h1>
      <p>Buraya sadece 'Admin' rolüne sahip kişiler girebilir.</p>
      
      <div className="mt-8 bg-gray-900 p-6 rounded-xl border border-red-500/30">
        <h2 className="text-xl font-bold mb-4">Tüm Kullanıcılar (Örnek)</h2>
        <p className="text-gray-400">Burada backend'den tüm üyeleri çekip listeleme, silme veya banlama işlemleri yapabilirsin.</p>
      </div>
    </div>
  );
}

export default SystemAdmin;