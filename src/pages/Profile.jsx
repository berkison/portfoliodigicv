import { useEffect, useState } from 'react';
import axios from 'axios';

function Profile() {
  const apiBaseUrl = "https://localhost:7148";
  const token = localStorage.getItem("userToken");
  
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  
  // Profil Form Verileri
  const [formData, setFormData] = useState({
    fullName: "",
    jobTitle: "",
    bio: "",
    phoneNumber: "", // Telefon eklendi
    address: "",     // Adres eklendi
    profileImage: null // Dosya olarak tutacağız
  });

  // Önizleme için mevcut resim URL'i
  const [currentImageUrl, setCurrentImageUrl] = useState(null);

  const getAuthHeader = () => ({ headers: { Authorization: `Bearer ${token}` } });

  // Sayfa açılınca mevcut verileri çek
  useEffect(() => {
    fetchProfileData();
  }, []);

  const fetchProfileData = async () => {
    try {
      const res = await axios.get(`${apiBaseUrl}/api/auth/get-user-profile`, getAuthHeader());
      const data = res.data;
      
      setFormData({
        fullName: data.fullName || "",
        jobTitle: data.jobTitle || "",
        bio: data.bio || "",
        phoneNumber: data.phoneNumber || "",
        address: data.address || "",
        profileImage: null
      });
      
      if (data.profileImageUrl) {
        setCurrentImageUrl(`${apiBaseUrl}${data.profileImageUrl}`);
      }
    } catch (err) {
      console.error("Profil verisi çekilemedi", err);
    }
  };

  // Güncelleme İşlemi
  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const data = new FormData();
    data.append("FullName", formData.fullName);
    data.append("JobTitle", formData.jobTitle);
    data.append("Bio", formData.bio);
    data.append("PhoneNumber", formData.phoneNumber);
    data.append("Address", formData.address);
    
    if (formData.profileImage) {
      data.append("ProfileImage", formData.profileImage);
    }

    try {
      // Backend'de bu endpoint'in (update-profile) olduğundan emin olmalısın
      const res = await axios.put(`${apiBaseUrl}/api/auth/update-profile`, data, {
        headers: { 
            "Authorization": `Bearer ${token}`,
            "Content-Type": "multipart/form-data"
        }
      });
      
      setMessage("✅ Profil başarıyla güncellendi!");
      
      // Resim güncellendiyse önizlemeyi yenile
      if (res.data.imageUrl) {
        setCurrentImageUrl(`${apiBaseUrl}${res.data.imageUrl}`);
      }
      
    } catch (err) {
      console.error(err);
      setMessage("❌ Güncelleme başarısız oldu.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      <h1 className="text-3xl font-bold text-white mb-8">Profil Ayarları ⚙️</h1>
      
      <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700">
        
        {/* Profil Resmi Alanı */}
        <div className="flex flex-col items-center mb-8">
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-purple-500 mb-4 bg-gray-700 flex items-center justify-center">
                {currentImageUrl ? (
                    <img src={currentImageUrl} alt="Profil" className="w-full h-full object-cover" />
                ) : (
                    <span className="text-4xl">👤</span>
                )}
            </div>
            <label className="cursor-pointer bg-gray-700 hover:bg-gray-600 text-white py-2 px-4 rounded-lg transition text-sm">
                Fotoğrafı Değiştir
                <input 
                    type="file" 
                    className="hidden" 
                    onChange={(e) => setFormData({...formData, profileImage: e.target.files[0]})} 
                />
            </label>
            {formData.profileImage && <p className="text-xs text-green-400 mt-2">Seçildi: {formData.profileImage.name}</p>}
        </div>

        <form onSubmit={handleUpdate} className="space-y-5">
            <div>
                <label className="text-sm text-gray-400 block mb-1">Ad Soyad</label>
                <input className="input-field" value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} />
            </div>

            <div>
                <label className="text-sm text-gray-400 block mb-1">Unvan / Meslek</label>
                <input className="input-field" placeholder="Örn: Senior Software Engineer" value={formData.jobTitle} onChange={e => setFormData({...formData, jobTitle: e.target.value})} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="text-sm text-gray-400 block mb-1">Telefon</label>
                    <input className="input-field" placeholder="+90 555..." value={formData.phoneNumber} onChange={e => setFormData({...formData, phoneNumber: e.target.value})} />
                </div>
                <div>
                    <label className="text-sm text-gray-400 block mb-1">Adres</label>
                    <input className="input-field" placeholder="Şehir, Ülke" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
                </div>
            </div>

            <div>
                <label className="text-sm text-gray-400 block mb-1">Hakkımda (Bio / Özet)</label>
                <textarea className="input-field h-32 resize-none" placeholder="Kendinizden kısaca bahsedin..." value={formData.bio} onChange={e => setFormData({...formData, bio: e.target.value})} />
            </div>

            {message && <p className={`text-center ${message.includes('✅') ? 'text-green-400' : 'text-red-400'}`}>{message}</p>}

            <button disabled={loading} className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-3 rounded-xl transition disabled:opacity-50">
                {loading ? 'Kaydediliyor...' : 'Değişiklikleri Kaydet'}
            </button>
        </form>

      </div>
      <style>{`.input-field { background:#111827; border:1px solid #374151; color:white; padding:0.75rem 1rem; border-radius:0.75rem; width:100%; outline:none; transition: all 0.2s; } .input-field:focus { border-color:#a855f7; background:#1f2937; }`}</style>
    </div>
  );
}

export default Profile;