import React, { useState } from 'react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import ResumePDF from '../components/pdf-templates/ResumePDF';
function ResumeBuilder() {
  // ÖRNEK VERİ (Formdan veya DB'den gelecek)
  const [resumeData, setResumeData] = useState({
    name: "Amelia Davis",
    address: "14 Tottenham Court Road, London",
    phone: "+44 20 7946 0638",
    email: "amelia.davis@mail.uk",
    linkedin: "linkedin.com/in/amelia.davis",
    image: "https://i.pravatar.cc/300?img=5", // Profil resmi URL'i
    summary: "Due to graduate in 2016, I have acquired technical knowledge and skills from my course as well as practical business skills...",
    interests: ["Sports", "Cooking", "Reading"],
    languages: [
        {name: "English", level: "Native speaker"},
        {name: "French", level: "Very good command"},
    ],
    experiences: [
      {
        position: "Junior Software Developer",
        company: "Explore the web ltd, London",
        date: "2015 - present",
        description: "Used a range of languages, operating systems and development tools as well as experiencing the system development life cycle."
      },
      {
        position: "Website Analyst",
        company: "Quality ltd, London",
        date: "2007 - 2010",
        description: "Creating online analyses, Writing personal branding plans."
      }
    ],
    skills: [
        {name: "Microsoft Office", percent: 90},
        {name: "Google Analytics", percent: 70},
        {name: "Google Adwords", percent: 60},
    ],
    referenceName: "Mr. Scott Williams",
    referenceContact: "+44 20 1212 4421 | scott.williams@mail.com"
  });

  return (
    <div className="min-h-screen bg-gray-900 p-10 flex flex-col items-center">
      <h1 className="text-3xl text-white font-bold mb-8">CV Oluşturucu</h1>

      {/* Burada inputlar olacak ve setResumeData ile state güncellenecek */}
      {/* Örnek input: */}
      {/* <input value={resumeData.name} onChange={e => setResumeData({...resumeData, name: e.target.value})} /> */}

      <div className="bg-gray-800 p-8 rounded-xl border border-gray-700 text-center">
        <p className="text-gray-400 mb-4">CV'niz hazır. Aşağıdaki butona tıklayarak tasarımı PDF olarak indirebilirsiniz.</p>
        
        <PDFDownloadLink 
          document={<ResumePDF data={resumeData} />} 
          fileName={`${resumeData.name.replace(" ", "_")}_CV.pdf`}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-all"
        >
          {({ blob, url, loading, error }) =>
            loading ? 'PDF Hazırlanıyor...' : '📥 CV PDF İndir'
          }
        </PDFDownloadLink>
      </div>

      {/* Önizleme (Opsiyonel: Ekranda PDF'i göstermek istersen PDFViewer kullanabilirsin) */}
      {/* <PDFViewer width="100%" height="600px"> <ResumePDF data={resumeData} /> </PDFViewer> */}
    </div>
  );
}

export default ResumeBuilder;