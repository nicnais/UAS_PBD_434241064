import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // 1. Pastikan import ini ada

function Penjualan() {
  const [penjualan, setPenjualan] = useState([]);
  const navigate = useNavigate(); // 2. Pastikan inisialisasi ini ada

  useEffect(() => {
    // Pastikan server backend sudah direstart jika baru menambah API ini
    axios.get('http://localhost:3001/api/penjualan')
      .then(res => setPenjualan(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      
      {/* --- BAGIAN JUDUL & TOMBOL --- */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h2>Daftar Penjualan</h2>
        
        {/* 3. INI ADALAH KODE TOMBOLNYA */}
        <button 
          onClick={() => navigate('/penjualan/baru')}
          style={{ 
            padding: "10px 20px", 
            background: "#28a745", // Warna Hijau
            color: "white", 
            border: "none", 
            cursor: "pointer",
            fontWeight: "bold",
            borderRadius: "5px"
          }}
        >
          +Tambah Data Penjualan
        </button>
      </div>

      {/* --- TABEL DATA --- */}
      <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead style={{ backgroundColor: "#17a2b8", color: "white" }}>
          <tr>
            <th>ID</th>
            <th>Tanggal</th>
            <th>Subtotal</th>
            <th>PPN</th>
            <th>Total Harga</th>
            <th>ID User</th>
            <th>ID Margin</th>
          </tr>
        </thead>
        <tbody>
          {penjualan.length === 0 ? (
            <tr>
              <td colSpan="7" style={{ textAlign: "center", fontStyle: "italic", padding: "20px" }}>
                Belum ada data penjualan. Silakan klik tombol hijau di atas.
              </td>
            </tr>
          ) : (
            penjualan.map((item) => (
              <tr key={item.idpenjualan}>
                <td style={{ textAlign: "center" }}>{item.idpenjualan}</td>
                <td>{new Date(item.created_at).toLocaleString()}</td>
                <td style={{ textAlign: "center" }}>{item.subtotal_nilai}</td>
                <td style={{ textAlign: "center" }}>{item.ppn}</td>
                <td style={{ textAlign: "center" }}>{item.total_nilai}</td>
                <td style={{ textAlign: "center" }}>{item.iduser}</td>
                <td style={{ textAlign: "center" }}>{item.idmargin_penjualan}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Penjualan;