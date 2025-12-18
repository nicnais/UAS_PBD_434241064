import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Import komponen
import Sidebar from './sidebar'; // Pastikan nama file sesuai (Sidebar.js)
import Login from './pages/login'; // Halaman Login Baru

// Import pages lainnya
import Barang from './pages/barang'; // Sesuaikan huruf besar/kecil nama file
import Vendor from './pages/vendor';
import Satuan from './pages/satuan';
import Role from './pages/role';
import Pengadaan from './pages/pengadaan';
import InputPengadaan from './pages/inputPengadaan';
import Penerimaan from './pages/penerimaan';
import InputPenerimaan from './pages/inputPenerimaan';
import Penjualan from './pages/penjualan';
import InputPenjualan from './pages/inputPenjualan';
import MarginPenjualan from './pages/margin_penjualan';
import KartuStok from './pages/kartustok';

function App() {
  // State untuk menyimpan status apakah user sudah login atau belum
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Cek LocalStorage saat aplikasi pertama kali dibuka (Reload)
  useEffect(() => {
    const user = localStorage.getItem("userLocal");
    if (user) {
      setIsLoggedIn(true); // Jika ada data user tersimpan, anggap sudah login
    }
  }, []);

  // Fungsi Logout (Dikirim ke Sidebar nanti)
  const handleLogout = () => {
    localStorage.removeItem("userLocal");
    setIsLoggedIn(false);
  };

  return (
    <Router>
      {/* LOGIKA PENGAMANAN TAMPILAN */}
      
      {!isLoggedIn ? (
        // JIKA BELUM LOGIN: Tampilkan HANYA halaman Login
        <Routes>
           {/* Kirim fungsi setIsLoggedIn ke Login.js agar bisa mengubah status */}
          <Route path="*" element={<Login setLoginStatus={setIsLoggedIn} />} />
        </Routes>
      ) : (
        // JIKA SUDAH LOGIN: Tampilkan Sidebar & Konten Utama
        <div style={{ display: 'flex' }}>
          
          {/* Kirim fungsi logout ke Sidebar agar tombol logout bekerja */}
          <Sidebar onLogout={handleLogout} /> 

          <div style={{ marginLeft: '220px', padding: '20px', width: '100%' }}>
            <Routes>
              <Route path="/" element={<h2>Selamat Datang di Sistem Organisasi Penjualan</h2>} />
              <Route path="/barang" element={<Barang />} />
              <Route path="/vendor" element={<Vendor />} />
              <Route path="/satuan" element={<Satuan />} />
              <Route path="/role" element={<Role />} />
              <Route path="/pengadaan" element={<Pengadaan />} />
              <Route path="/pengadaan/baru" element={<InputPengadaan />} />
              <Route path="/penerimaan" element={<Penerimaan />} />
              <Route path="/penerimaan/baru" element={<InputPenerimaan />} />
              <Route path="/penjualan" element={<Penjualan />} />
              <Route path="/penjualan/baru" element={<InputPenjualan />} />
              <Route path="/margin_penjualan" element={<MarginPenjualan />} />
              <Route path="/kartustok" element={<KartuStok />} />
              
              {/* Jika user mengakses halaman sembarangan, kembalikan ke home */}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </div>
        </div>
      )}
    </Router>
  );
}

export default App;