import { Outlet } from 'react-router-dom';

function DashboardLayout() {
  return (
    // Burayı tamamen temizledik. 
    // Çünkü artık tüm tasarımı (Sidebar, Renkler, Boyutlar) Dashboard.jsx yönetiyor.
    // Layout sadece sayfayı ekrana basmakla (Outlet) görevli olsun yeter.
    <>
        <Outlet />
    </>
  );
}

export default DashboardLayout;