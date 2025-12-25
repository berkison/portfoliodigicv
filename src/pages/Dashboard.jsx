import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { PDFDownloadLink } from '@react-pdf/renderer'; 
import ResumePDF from '../components/pdf-templates/ResumePDF'; 

function Dashboard() {
  const navigate = useNavigate();
  const apiBaseUrl = "https://localhost:7148"; 
  const token = localStorage.getItem("userToken");
  const userName = localStorage.getItem("userName"); 
  const userEmail = localStorage.getItem("userEmail"); 
  
  // UI STATE
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLoading, setIsLoading] = useState(true); 
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // DATA STATE
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [socials, setSocials] = useState([]);
  const [messages, setMessages] = useState([]);
  const [isPublic, setIsPublic] = useState(true); 
  const [userProfile, setUserProfile] = useState(null);

  // FORM STATES
  const [projectForm, setProjectForm] = useState({ title: "", description: "", github: "", liveDemo: "", imageFile: null });
  const [skillForm, setSkillForm] = useState({ title: "", percent: 50, imageFile: null });
  const [expForm, setExpForm] = useState({ companyName: "", position: "", description: "", startDate: "", endDate: "" });
  const [socialForm, setSocialForm] = useState({ platformName: "", url: "", imageFile: null });

  // PROFILE FORM STATE
  const [profileForm, setProfileForm] = useState({
    fullName: "",
    jobTitle: "",
    bio: "",
    phoneNumber: "",
    address: "",
    languages: "",
    referenceName: "",
    referenceContact: "",
    profileImage: null
  });
  const [currentImageUrl, setCurrentImageUrl] = useState(null);
  const [profileUpdateMsg, setProfileUpdateMsg] = useState("");

  const getAuthHeader = () => ({ headers: { Authorization: `Bearer ${token}` } });

  useEffect(() => {
    if (!token) {
      navigate("/login"); 
    } else {
      refreshAllData().finally(() => setIsLoading(false)); 
    }
  }, [navigate, token]);

  const refreshAllData = async () => {
    await Promise.all([
        fetchProjects(), 
        fetchSkills(), 
        fetchExperiences(), 
        fetchSocials(), 
        fetchMessages(), 
        fetchPrivacyStatus(),
        fetchUserProfile() 
    ]);
  };

  // --- API CALLS ---
  const fetchUserProfile = async () => { 
    try { 
      const res = await axios.get(`${apiBaseUrl}/api/auth/get-user-profile`, getAuthHeader()); 
      const data = res.data;
      setUserProfile(data);
      setProfileForm({
        fullName: data.fullName || "",
        jobTitle: data.jobTitle || "",
        bio: data.bio || "",
        phoneNumber: data.phoneNumber || "",
        address: data.address || "",
        profileImage: null,
        languages: data.languages || "",
        referenceContact: data.referenceContact || "",
        referenceName: data.referenceName || ""
      });
      if (data.profileImageUrl) {
        const encodedUrl = encodeURI(`${apiBaseUrl}${data.profileImageUrl.startsWith('/') ? '' : '/'}${data.profileImageUrl}`);
        setCurrentImageUrl(encodedUrl);
      }
    } catch (err) { console.error(err); } 
  };

  const fetchPrivacyStatus = async () => { try { const res = await axios.get(`${apiBaseUrl}/api/auth/profile-status`, getAuthHeader()); setIsPublic(res.data.isPublic); } catch (err) { console.error(err); } };
  const fetchProjects = async () => { try { const res = await axios.get(`${apiBaseUrl}/api/Projects`, getAuthHeader()); setProjects(res.data); } catch (err) { console.error(err); } };
  const fetchSkills = async () => { try { const res = await axios.get(`${apiBaseUrl}/api/Skills`, getAuthHeader()); setSkills(res.data); } catch (err) { console.error(err); } };
  const fetchExperiences = async () => { try { const res = await axios.get(`${apiBaseUrl}/api/Experiences`, getAuthHeader()); setExperiences(res.data); } catch (err) { console.error(err); } };
  const fetchSocials = async () => { try { const res = await axios.get(`${apiBaseUrl}/api/SocialMedias`, getAuthHeader()); setSocials(res.data); } catch (err) { console.error(err); } };
  const fetchMessages = async () => { try { const res = await axios.get(`${apiBaseUrl}/api/ContactMessages`, getAuthHeader()); setMessages(res.data); } catch (err) { console.error(err); } };

  // --- ACTIONS ---
  const handleTogglePrivacy = async () => { try { const res = await axios.post(`${apiBaseUrl}/api/auth/toggle-privacy`, {}, getAuthHeader()); setIsPublic(res.data.isPublic); } catch (error) { alert("Hata oluştu."); } };
  const handleDelete = async (endpoint, id, refreshFunc) => { if (!window.confirm("Silmek istediğine emin misin?")) return; try { await axios.delete(`${apiBaseUrl}/api/${endpoint}/${id}`, getAuthHeader()); refreshFunc(); } catch (error) { alert("Silinemedi!"); } };

  // --- FORM HANDLERS ---
  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setProfileUpdateMsg("⏳ Güncelleniyor...");
    const data = new FormData();
    data.append("FullName", profileForm.fullName);
    data.append("JobTitle", profileForm.jobTitle);
    data.append("Bio", profileForm.bio);
    data.append("PhoneNumber", profileForm.phoneNumber);
    data.append("Address", profileForm.address);
    data.append("Languages", profileForm.languages);
    data.append("ReferenceName", profileForm.referenceName);
    data.append("ReferenceContact", profileForm.referenceContact);
    if (profileForm.profileImage) data.append("ProfileImage", profileForm.profileImage);

    try {
      await axios.put(`${apiBaseUrl}/api/auth/update-profile`, data, {
        headers: { ...getAuthHeader().headers, "Content-Type": "multipart/form-data" }
      });
      setProfileUpdateMsg("✅ Profil başarıyla güncellendi!");
      fetchUserProfile(); 
    } catch (err) {
      setProfileUpdateMsg("❌ Güncelleme başarısız oldu.");
    }
  };

  const handleAddProject = async (e) => { e.preventDefault(); const fd = new FormData(); Object.keys(projectForm).forEach(k=>fd.append(k.charAt(0).toUpperCase()+k.slice(1), projectForm[k])); try{await axios.post(`${apiBaseUrl}/api/Projects`, fd, {headers:{...getAuthHeader().headers,"Content-Type":"multipart/form-data"}}); setProjectForm({title:"",description:"",github:"",liveDemo:"",imageFile:null}); fetchProjects();}catch(e){alert(e.message);} };
  const handleAddSkill = async (e) => { e.preventDefault(); const fd = new FormData(); Object.keys(skillForm).forEach(k=>fd.append(k.charAt(0).toUpperCase()+k.slice(1), skillForm[k])); try{await axios.post(`${apiBaseUrl}/api/Skills`, fd, {headers:{...getAuthHeader().headers,"Content-Type":"multipart/form-data"}}); setSkillForm({title:"",percent:50,imageFile:null}); fetchSkills();}catch(e){alert(e.message);} };
  const handleAddExperience = async (e) => {
    e.preventDefault();
    const payload = { companyName: expForm.companyName, position: expForm.position, description: expForm.description, startDate: expForm.startDate || null, endDate: expForm.endDate || null };
    try { await axios.post(`${apiBaseUrl}/api/Experiences`, payload, getAuthHeader()); alert("Deneyim Eklendi!"); setExpForm({ companyName: "", position: "", description: "", startDate: "", endDate: "" }); fetchExperiences(); } catch (error) { alert("Hata: " + (error.response?.data?.title || error.message)); }
  };
  const handleAddSocial = async (e) => { e.preventDefault(); try{await axios.post(`${apiBaseUrl}/api/SocialMedias`, socialForm, getAuthHeader()); setSocialForm({platformName:"",url:"",imageFile:null}); fetchSocials();}catch(e){alert(e.message);} };

  // --- PDF VERİ HAZIRLAMA ---
  const resumeData = {
    name: userProfile?.fullName || userName || "İsimsiz",
    jobTitle: userProfile?.jobTitle || "",
    email: userProfile?.email || userEmail || "",
    address: userProfile?.address || "Belirtilmedi", 
    phone: userProfile?.phoneNumber || "Belirtilmedi", 
    linkedin: socials.find(s => s.platformName.toLowerCase().includes("linkedin"))?.url || "",
    summary: userProfile?.bio || "Modern Portfolio platformu üzerinden oluşturulan dinamik CV.", 
    image: currentImageUrl || null, 
    referenceName: userProfile?.referenceName || "Talep üzerine verilecektir.", 
    referenceContact: userProfile?.referenceContact || "",
    languages: userProfile?.languages 
      ? userProfile.languages.split(',').map(lang => {
          const parts = lang.split('(');
          return { 
            name: parts[0].trim(), 
            level: parts[1] ? parts[1].replace(')', '').trim() : "" 
          };
        })
      : [], 
    experiences: experiences.map(e => ({
        position: e.position,
        company: e.companyName,
        date: `${e.startDate ? new Date(e.startDate).getFullYear() : ''} - ${e.endDate ? new Date(e.endDate).getFullYear() : 'Devam'}`,
        description: e.description
    })),
    skills: skills.map(s => ({ name: s.title, percent: s.percent }))
  };

  if (isLoading) return <div className="min-h-screen bg-gray-950 flex items-center justify-center text-blue-500 animate-pulse">Yükleniyor...</div>;

  const TabButton = ({ id, label, icon }) => (
    <button 
      onClick={() => { setActiveTab(id); setMobileMenuOpen(false); }}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 font-medium ${activeTab === id ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}
    >
      <span>{icon}</span> {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 flex flex-col md:flex-row font-sans relative">
      {mobileMenuOpen && (
        <div onClick={() => setMobileMenuOpen(false)} className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[55] md:hidden animate-fade-in"></div>
      )}

      {/* SIDEBAR */}
      <aside className={`fixed top-0 left-0 h-full w-64 bg-gray-900/95 backdrop-blur-xl border-r border-white/5 z-[60] transition-transform duration-300 ease-in-out ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:static md:translate-x-0 md:h-auto md:z-auto`}>
        <div className="h-full flex flex-col p-6 overflow-y-auto">
          <div className="mb-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Admin<span className="text-white">Panel</span></h1>
              <button onClick={() => setMobileMenuOpen(false)} className="md:hidden text-gray-400 hover:text-white text-xl">✕</button>
            </div>
            
            {/* ANA SAYFAYA DÖN BUTONU */}
            <Link to="/" className="flex items-center justify-center gap-2 w-full py-2.5 bg-gray-800 hover:bg-gray-700 text-gray-200 rounded-xl border border-white/5 text-sm font-semibold transition-all shadow-sm">
              🏠 Ana Sayfaya Dön
            </Link>
          </div>

          <nav className="flex-1 space-y-2">
            <TabButton id="dashboard" label="Genel Bakış" icon="📊" />
            <TabButton id="profile" label="Profil Ayarları" icon="👤" />
            <TabButton id="projects" label="Projeler" icon="🚀" />
            <TabButton id="skills" label="Yetenekler" icon="⚡" />
            <TabButton id="experiences" label="Deneyimler" icon="💼" />
            <TabButton id="social" label="Sosyal Medya" icon="🌐" />
          </nav>

          <div className="pt-6 border-t border-gray-800 mt-auto">
            <div className="flex items-center gap-3 mb-4 bg-gray-800/50 p-3 rounded-lg">
                <div className={`w-3 h-3 rounded-full ${isPublic ? 'bg-green-500 shadow-[0_0_10px_#22c55e]' : 'bg-red-500'}`}></div>
                <div className="flex-1">
                    <p className="text-xs text-gray-400">Profil Durumu</p>
                    <p className="text-sm font-bold">{isPublic ? 'Herkese Açık' : 'Gizli'}</p>
                </div>
            </div>
            <button onClick={handleTogglePrivacy} className={`w-full py-2 rounded-lg text-sm font-bold border transition-all ${isPublic ? 'border-red-500/50 text-red-400 hover:bg-red-500/10' : 'border-green-500/50 text-green-400 hover:bg-green-500/10'}`}>
                {isPublic ? 'Gizliye Al 🔒' : 'Yayınla 🌍'}
            </button>
          </div>
        </div>
      </aside>

      {/* MOBİL HEADER */}
      <div className="md:hidden p-4 bg-gray-900 border-b border-gray-800 flex justify-between items-center sticky top-0 z-40">
        <h1 className="font-bold text-xl bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Admin Panel</h1>
        <button onClick={() => setMobileMenuOpen(true)} className="p-2 bg-gray-800 rounded border border-gray-700 text-gray-200">☰</button>
      </div>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto w-full">
        {activeTab === 'dashboard' && (
          <div className="space-y-8 animate-fade-in">
             <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-white">Hoşgeldin, {userProfile?.fullName || userName} 👋</h2>
                    <p className="text-gray-400 mt-1">Sitenin genel durumunu buradan yönetebilirsin.</p>
                </div>
                <PDFDownloadLink document={<ResumePDF data={resumeData} />} fileName={`${userProfile?.fullName || "CV"}_CV.pdf`} className="bg-white text-gray-900 hover:bg-gray-200 px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg transition-transform hover:scale-105">
                    {({ loading }) => (loading ? 'Hazırlanıyor...' : '📄 CV İndir')}
                </PDFDownloadLink>
             </div>
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { l: 'Projeler', v: projects.length, c: 'text-blue-400', b: 'bg-blue-500/10' },
                  { l: 'Yetenekler', v: skills.length, c: 'text-purple-400', b: 'bg-purple-500/10' },
                  { l: 'Deneyim', v: experiences.length, c: 'text-orange-400', b: 'bg-orange-500/10' },
                  { l: 'Mesajlar', v: messages.length, c: 'text-green-400', b: 'bg-green-500/10' },
                ].map((s,i) => (
                  <div key={i} className={`p-4 rounded-xl border border-white/5 ${s.b}`}>
                    <p className="text-2xl font-bold text-white">{s.v}</p>
                    <p className={`text-sm ${s.c}`}>{s.l}</p>
                  </div>
                ))}
             </div>
             <div className="bg-gray-900/50 border border-white/5 rounded-2xl p-6">
                <h3 className="text-xl font-bold mb-4">📩 Mesajlar ({messages.length})</h3>
                {messages.length===0 ? <p className="text-gray-500">Mesaj yok.</p> : messages.map(msg=>(
                   <div key={msg.id} className="bg-gray-800 p-4 rounded-xl mb-3 flex justify-between">
                      <div><h4 className="font-bold text-white">{msg.senderName}</h4><p className="text-gray-400 text-sm">{msg.messageBody}</p></div>
                      <button onClick={()=>handleDelete('ContactMessages', msg.id, fetchMessages)} className="text-red-500 text-sm">Sil</button>
                   </div>
                ))}
             </div>
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="max-w-2xl mx-auto animate-fade-in space-y-6">
            <h2 className="text-2xl font-bold text-white">Profil Ayarları 👤</h2>
            <div className="bg-gray-900 p-8 rounded-2xl border border-white/10 shadow-2xl">
                <form onSubmit={handleUpdateProfile} className="space-y-6">
                    <div className="flex flex-col items-center gap-4 mb-4">
                        <div className="w-28 h-28 rounded-full border-4 border-blue-600/50 overflow-hidden bg-gray-800 flex items-center justify-center shadow-inner">
                            {currentImageUrl ? <img src={currentImageUrl} className="w-full h-full object-cover" /> : <span className="text-4xl">👤</span>}
                        </div>
                        <label className="cursor-pointer bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg text-xs transition border border-white/5 shadow-md">
                            Fotoğraf Değiştir
                            <input type="file" className="hidden" onChange={e => setProfileForm({...profileForm, profileImage: e.target.files[0]})} />
                        </label>
                        {profileForm.profileImage && <p className="text-[10px] text-green-400">Seçildi: {profileForm.profileImage.name}</p>}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div><label className="text-[10px] text-gray-500 uppercase ml-1 tracking-wider font-semibold">Ad Soyad</label><input className="input-field" placeholder="Örn: Berkan Özari" value={profileForm.fullName} onChange={e => setProfileForm({...profileForm, fullName: e.target.value})} /></div>
                        <div><label className="text-[10px] text-gray-500 uppercase ml-1 tracking-wider font-semibold">Unvan</label><input className="input-field" placeholder="Örn: Yazılım Mühendisi" value={profileForm.jobTitle} onChange={e => setProfileForm({...profileForm, jobTitle: e.target.value})} /></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div><label className="text-[10px] text-gray-500 uppercase ml-1 tracking-wider font-semibold">Telefon</label><input className="input-field" placeholder="+90 5XX..." value={profileForm.phoneNumber} onChange={e => setProfileForm({...profileForm, phoneNumber: e.target.value})} /></div>
                        <div><label className="text-[10px] text-gray-500 uppercase ml-1 tracking-wider font-semibold">Lokasyon</label><input className="input-field" placeholder="İstanbul, Türkiye" value={profileForm.address} onChange={e => setProfileForm({...profileForm, address: e.target.value})} /></div>
                    </div>

                    <div>
                        <label className="text-[10px] text-gray-500 uppercase ml-1 tracking-wider font-semibold">Diller (Virgülle ayırın)</label>
                        <input className="input-field" placeholder="Örn: Türkçe (Anadil), İngilizce (B2)" value={profileForm.languages} onChange={e => setProfileForm({...profileForm, languages: e.target.value})} />
                        <p className="text-[9px] text-gray-600 mt-1 ml-1">* Format: Dil Adı (Seviye)</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-gray-800/20 rounded-xl border border-white/5">
                        <div className="col-span-full mb-1"><h4 className="text-[11px] font-bold text-blue-400 uppercase tracking-widest">Referans Bilgileri</h4></div>
                        <div><label className="text-[10px] text-gray-500 uppercase ml-1 tracking-wider">Ad Soyad</label><input className="input-field" placeholder="Referans Kişi" value={profileForm.referenceName} onChange={e => setProfileForm({...profileForm, referenceName: e.target.value})} /></div>
                        <div><label className="text-[10px] text-gray-500 uppercase ml-1 tracking-wider">İletişim</label><input className="input-field" placeholder="E-posta veya Tel" value={profileForm.referenceContact} onChange={e => setProfileForm({...profileForm, referenceContact: e.target.value})} /></div>
                    </div>

                    <div><label className="text-[10px] text-gray-500 uppercase ml-1 tracking-wider font-semibold">Hakkımda</label><textarea className="input-field h-32 resize-none" placeholder="Kendinizden kısaca bahsedin..." value={profileForm.bio} onChange={e => setProfileForm({...profileForm, bio: e.target.value})} /></div>
                    
                    {profileUpdateMsg && <p className={`text-center text-sm font-medium ${profileUpdateMsg.includes('✅') ? 'text-green-400' : 'text-blue-400'}`}>{profileUpdateMsg}</p>}
                    <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-bold hover:opacity-90 transition shadow-lg transform active:scale-95">
                        Değişiklikleri Kaydet
                    </button>
                </form>
            </div>
          </div>
        )}

        {activeTab === 'projects' && (
           <div className="space-y-6 animate-fade-in">
              <h2 className="text-2xl font-bold">Proje Yönetimi</h2>
              <form onSubmit={handleAddProject} className="bg-gray-900 p-4 rounded-xl grid gap-3 border border-white/10">
                 <input className="input-field" placeholder="Başlık" value={projectForm.title} onChange={e => setProjectForm({...projectForm, title: e.target.value})} />
                 <input className="input-field" type="file" onChange={e => setProjectForm({...projectForm, imageFile: e.target.files[0]})} />
                 <textarea className="input-field h-20" placeholder="Açıklama" value={projectForm.description} onChange={e => setProjectForm({...projectForm, description: e.target.value})} />
                 <button className="bg-blue-600 text-white p-2 rounded">Ekle</button>
              </form>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                 {projects.map(p => (
                    <div key={p.id} className="bg-gray-800 p-4 rounded-xl border border-gray-700 flex justify-between">
                       <div><h3 className="font-bold">{p.title}</h3><p className="text-xs text-gray-400">{p.description}</p></div>
                       <button onClick={()=>handleDelete('Projects',p.id,fetchProjects)} className="text-red-500">Sil</button>
                    </div>
                 ))}
              </div>
           </div>
        )}

        {activeTab === 'skills' && (
           <div className="space-y-6 animate-fade-in">
              <h2 className="text-2xl font-bold">Yetenekler</h2>
              <form onSubmit={handleAddSkill} className="flex gap-2 bg-gray-900 p-4 rounded-xl border border-white/10">
                 <input className="input-field flex-1" placeholder="Yetenek" value={skillForm.title} onChange={e => setSkillForm({...skillForm, title: e.target.value})} />
                 <input className="input-field w-20" type="number" placeholder="%" value={skillForm.percent} onChange={e => setSkillForm({...skillForm, percent: e.target.value})} />
                 <button className="bg-purple-600 text-white p-2 px-4 rounded">Ekle</button>
              </form>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                 {skills.map(s => (
                    <div key={s.id} className="bg-gray-800 p-3 rounded-xl border border-gray-700 flex justify-between items-center">
                       <span>{s.title} (%{s.percent})</span>
                       <button onClick={()=>handleDelete('Skills',s.id,fetchSkills)} className="text-red-500">✕</button>
                    </div>
                 ))}
              </div>
           </div>
        )}

        {activeTab === 'experiences' && (
           <div className="space-y-6 animate-fade-in">
              <h2 className="text-2xl font-bold">Deneyimler</h2>
              <form onSubmit={handleAddExperience} className="bg-gray-900 p-4 rounded-xl grid grid-cols-2 gap-3 border border-white/10">
                 <input className="input-field" placeholder="Şirket" value={expForm.companyName} onChange={e => setExpForm({...expForm, companyName: e.target.value})} />
                 <input className="input-field" placeholder="Pozisyon" value={expForm.position} onChange={e => setExpForm({...expForm, position: e.target.value})} />
                 <div className="flex flex-col"><label className="text-xs text-gray-400 mb-1">Başlangıç</label><input type="date" className="input-field" value={expForm.startDate} onChange={e => setExpForm({...expForm, startDate: e.target.value})} /></div>
                 <div className="flex flex-col"><label className="text-xs text-gray-400 mb-1">Bitiş</label><input type="date" className="input-field" value={expForm.endDate} onChange={e => setExpForm({...expForm, endDate: e.target.value})} /></div>
                 <textarea className="input-field col-span-2" placeholder="Açıklama" value={expForm.description} onChange={e => setExpForm({...expForm, description: e.target.value})} />
                 <button className="bg-orange-600 text-white p-2 rounded col-span-2">Ekle</button>
              </form>
              <div className="space-y-3">
                 {experiences.map(e => (
                    <div key={e.id} className="bg-gray-800 p-4 rounded-xl border-l-4 border-orange-500 flex justify-between">
                       <div><h4 className="font-bold">{e.companyName}</h4><p className="text-orange-400 text-sm">{e.position}</p><p className="text-xs text-gray-500">{e.startDate ? new Date(e.startDate).getFullYear() : ''} - {e.endDate ? new Date(e.endDate).getFullYear() : 'Devam'}</p></div>
                       <button onClick={()=>handleDelete('Experiences',e.id,fetchExperiences)} className="text-red-500">Sil</button>
                    </div>
                 ))}
              </div>
           </div>
        )}

        {activeTab === 'social' && (
           <div className="space-y-6 animate-fade-in">
              <h2 className="text-2xl font-bold">Sosyal Medya</h2>
              <form onSubmit={handleAddSocial} className="flex gap-2 bg-gray-900 p-4 rounded-xl border border-white/10">
                 <input className="input-field flex-1" placeholder="Platform" value={socialForm.platformName} onChange={e => setSocialForm({...socialForm, platformName: e.target.value})} />
                 <input className="input-field flex-1" placeholder="URL" value={socialForm.url} onChange={e => setSocialForm({...socialForm, url: e.target.value})} />
                 <button className="bg-pink-600 text-white p-2 px-4 rounded">Ekle</button>
              </form>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                 {socials.map(s => (
                    <div key={s.id} className="bg-gray-800 p-3 rounded-xl border border-gray-700 flex justify-between items-center">
                       <span>{s.platformName}</span>
                       <button onClick={()=>handleDelete('SocialMedias',s.id,fetchSocials)} className="text-red-500">✕</button>
                    </div>
                 ))}
              </div>
           </div>
        )}
      </main>

      <style>{`
        .input-field { background:#111827; border:1px solid #374151; color:white; padding:0.6rem 1rem; border-radius:0.7rem; width:100%; outline:none; transition: all 0.2s; }
        .input-field:focus { border-color:#3b82f6; background: #1f2937; box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.1); }
        input[type="date"]::-webkit-calendar-picker-indicator { filter: invert(1); cursor: pointer; }
        @keyframes fadeIn { from{opacity:0;transform:translateY(5px)} to{opacity:1;transform:translateY(0)} }
        .animate-fade-in { animation: fadeIn 0.3s ease-out forwards; }
      `}</style>
    </div>
  );
}

export default Dashboard;