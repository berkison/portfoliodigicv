import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

function UserPortfolio() {
  const { username } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);
  const apiBaseUrl = "https://localhost:7148";

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (!username) return;
        const res = await axios.get(`${apiBaseUrl}/api/Public/GetPortfolio/${username}`);
        setData(res.data);
      } catch (err) {
        if (err.response && err.response.status === 403) {
          alert("Bu profil gizlidir!");
        }
        setError(true);
      }
    };
    fetchData();
  }, [username]);

  if (error) return <div className="min-h-screen bg-black text-white flex items-center justify-center">Profil erişime kapalı veya bulunamadı.</div>;
  if (!data) return <div className="min-h-screen bg-black text-white flex items-center justify-center">Yükleniyor...</div>;

  return (
    <div className="min-h-screen bg-[#050505] text-gray-200 font-sans selection:bg-purple-500/30">
      
      {/* ÜST BİLGİ VE KİMLİK */}
      <header className="py-24 border-b border-white/5 bg-gradient-to-b from-[#0a0a0a] to-transparent">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center gap-10">
          <div className="w-40 h-40 rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(168,85,247,0.15)] bg-zinc-900">
            {data.user.profileImageUrl ? (
              <img src={`${apiBaseUrl}${data.user.profileImageUrl}`} className="w-full h-full object-cover" alt="Profile" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-zinc-700">IMAGE</div>
            )}
          </div>
          <div className="text-center md:text-left space-y-4 flex-1">
            <h1 className="text-5xl font-bold tracking-tight text-white">{data.user.fullName}</h1>
            <p className="text-xl text-purple-400 font-medium uppercase tracking-widest text-sm">{data.user.jobTitle}</p>
            <p className="text-gray-400 leading-relaxed max-w-2xl">{data.user.bio}</p>
            
            <div className="flex flex-wrap justify-center md:justify-start gap-6 pt-4 text-xs font-mono text-gray-500">
              <span className="flex items-center gap-2 underline underline-offset-4 decoration-purple-500/50">{data.user.email}</span>
              {data.user.phoneNumber && <span>{data.user.phoneNumber}</span>}
              {data.user.address && <span className="text-zinc-500">{data.user.address}</span>}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-3 gap-16">
        
        {/* SOL KOLON: YETENEKLER, DİLLER, SOSYAL MEDYA */}
        <div className="lg:col-span-1 space-y-16">
          
          {/* YETENEKLER */}
          {data.skills.length > 0 && (
            <section className="space-y-6">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-white border-b border-white/10 pb-2">Technical Skills</h2>
              <div className="space-y-4">
                {data.skills.map(skill => (
                  <div key={skill.id} className="group">
                    <div className="flex justify-between text-xs mb-2 uppercase tracking-tighter">
                      <span className="text-gray-300">{skill.title}</span>
                      <span className="text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity">%{skill.percent}</span>
                    </div>
                    <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
                      <div className="h-full bg-purple-500 transition-all duration-1000" style={{ width: `${skill.percent}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* DİLLER */}
          {data.user.languages && (
            <section className="space-y-6">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-white border-b border-white/10 pb-2">Languages</h2>
              <p className="text-gray-400 text-sm leading-relaxed italic">
                {data.user.languages}
              </p>
            </section>
          )}

          {/* SOSYAL MEDYA LİNKLERİ (AppUser'daki yeni alanlar) */}
          <section className="space-y-6">
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-white border-b border-white/10 pb-2">Presence</h2>
            <div className="grid grid-cols-1 gap-3">
              {data.user.linkedInUrl && (
                <a href={data.user.linkedInUrl} target="_blank" className="text-sm text-zinc-400 hover:text-white transition-colors flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> LinkedIn
                </a>
              )}
              {data.user.gitHubUrl && (
                <a href={data.user.gitHubUrl} target="_blank" className="text-sm text-zinc-400 hover:text-white transition-colors flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-white"></span> GitHub
                </a>
              )}
              {data.user.personalWebsiteUrl && (
                <a href={data.user.personalWebsiteUrl} target="_blank" className="text-sm text-zinc-400 hover:text-white transition-colors flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span> Portfolio Website
                </a>
              )}
            </div>
          </section>
        </div>

        {/* SAĞ KOLON: DENEYİM VE PROJELER */}
        <div className="lg:col-span-2 space-y-20">
          
          {/* İŞ DENEYİMİ */}
          {data.experiences.length > 0 && (
            <section className="space-y-10">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-white border-b border-white/10 pb-2">Professional Experience</h2>
              <div className="space-y-12">
                {data.experiences.map(exp => (
                  <div key={exp.id} className="relative pl-8 border-l border-white/5 group">
                    <div className="absolute -left-[4.5px] top-0 w-2 h-2 rounded-full bg-zinc-800 group-hover:bg-purple-500 transition-colors"></div>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-2">
                      <h3 className="text-lg font-bold text-white uppercase tracking-tight">{exp.position}</h3>
                      <span className="text-[10px] font-mono text-zinc-500 bg-white/5 px-2 py-0.5 rounded">{exp.startDate} — {exp.endDate}</span>
                    </div>
                    <h4 className="text-purple-400 text-sm font-medium mt-1">{exp.companyName}</h4>
                    <p className="mt-4 text-gray-400 text-sm leading-relaxed">{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* PROJELER */}
          {data.projects.length > 0 && (
            <section className="space-y-10">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-white border-b border-white/10 pb-2">Selected Works</h2>
              <div className="grid grid-cols-1 gap-8">
                {data.projects.map(proj => (
                  <div key={proj.id} className="group bg-white/[0.02] border border-white/5 rounded-xl overflow-hidden hover:border-white/10 transition-all">
                    {proj.imageUrl && <img src={`${apiBaseUrl}${proj.imageUrl}`} className="w-full h-56 object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt={proj.title} /> }
                    <div className="p-8 space-y-4">
                      <h3 className="text-xl font-bold text-white tracking-tight">{proj.title}</h3>
                      <p className="text-gray-400 text-sm leading-relaxed">{proj.description}</p>
                      {proj.githubLink && (
                        <a href={proj.githubLink} target="_blank" className="inline-block text-[10px] font-bold uppercase tracking-widest text-purple-400 hover:text-white transition-colors">
                          Source Code Reference
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* REFERANSLAR */}
          {data.user.referenceName && (
            <section className="space-y-10 pt-10">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-white border-b border-white/10 pb-2">References</h2>
              <div className="p-8 bg-purple-500/5 border border-purple-500/10 rounded-xl">
                <h3 className="text-white font-bold tracking-tight">{data.user.referenceName}</h3>
                <p className="text-zinc-500 text-sm mt-1">{data.user.referenceContact}</p>
              </div>
            </section>
          )}

        </div>
      </main>

      <footer className="py-20 text-center border-t border-white/5">
        <p className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">
          {data.user.fullName} / Personal Digital Archive / {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}

export default UserPortfolio;