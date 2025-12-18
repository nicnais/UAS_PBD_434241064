import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Barang() {
  const [barang, setBarang] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // 1. State Switch Filter
  const [showActiveOnly, setShowActiveOnly] = useState(true);
  
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:3001/api/barang')
      .then(res => {
        setBarang(res.data);
        setLoading(false); // Matikan loading jika SUKSES
      })
      .catch(err => {
        console.error(err);
        setLoading(false); // <--- WAJIB: Matikan loading jika GAGAL
      });
  }, []);

  // 2. Logika Filter (Hanya ambil yang status == 1 jika switch nyala)
  const filteredData = showActiveOnly 
    ? barang.filter(item => item.status === 1) 
    : barang;

  return (
    <div style={{ padding: "20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>Daftar Barang</h2>
        {/* Tombol Tambah Barang (Opsional jika Anda sudah punya) */}
      </div>

      {/* 3. Tampilan Switch Modern */}
      <div className="switch-wrapper">
        <label className="switch">
          <input 
            type="checkbox" 
            checked={showActiveOnly}
            onChange={() => setShowActiveOnly(!showActiveOnly)}
          />
          <span className="slider"></span>
        </label>
        <span 
            className="switch-label" 
            onClick={() => setShowActiveOnly(!showActiveOnly)}
            style={{ color: showActiveOnly ? "#28a745" : "#666" }}
        >
          {showActiveOnly ? "Hanya Barang Aktif" : "Tampilkan Semua"}
        </span>
      </div>

      {loading ? (
        <p>Loading data...</p>
      ) : (
        <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%", marginTop: "20px" }}>
          <thead style={{ backgroundColor: "#007bff", color: "white" }}>
            <tr>
              <th>ID</th>
              <th>Nama Produk</th>
              <th>Satuan</th>
              <th>Harga</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {/* 4. Gunakan filteredData untuk mapping */}
            {filteredData.map((item) => (
              <tr key={item.idbarang} style={{ opacity: item.status === 1 ? 1 : 0.5 }}>
                <td style={{ textAlign: "center" }}>{item.idbarang}</td>
                <td>{item.nama_barang}</td>
                <td style={{ textAlign: "center" }}>{item.nama_satuan}</td>
                <td style={{ textAlign: "right" }}>Rp {item.harga.toLocaleString('id-ID')}</td>
                <td style={{ textAlign: "center" }}>
                   {item.status === 1 ? "Aktif" : "Non-Aktif"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Barang;