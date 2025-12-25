// src/components/MainLayout.jsx
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-950 text-gray-100 font-sans">
      {/* Navbar her zaman üstte */}
      <Navbar />

      {/* İçerik Alanı: Outlet, alt route'ların (Home, Login vb.) geleceği yerdir */}
      <main className="flex-grow pt-16 relative w-full">
         <div className="absolute inset-0 -z-10 h-full w-full bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20 pointer-events-none"></div>
         
         <Outlet /> 
      </main>

      {/* Footer her zaman altta */}
      <Footer />
    </div>
  );
}

export default MainLayout;