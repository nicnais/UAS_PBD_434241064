import React, { useState, useEffect } from 'react';
import axios from 'axios';

function MarginPenjualan() {
  const [marginPenjualan, setMarginPenjualan] = useState([]);
  
  // 1. State untuk Switch
  const [showActiveOnly, setShowActiveOnly] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:3001/api/margin_penjualan')
      .then(res => setMarginPenjualan(res.data))
      .catch(err => console.error(err));
  }, []);

  // 2. Logika Filter (Status 1 = Aktif)
  const filteredData = showActiveOnly 
    ? marginPenjualan.filter(item => item.status === 1) 
    : marginPenjualan;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Daftar Margin Penjualan</h2>

      {/* 3. Tombol Switch Modern */}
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
          {showActiveOnly ? "Hanya Margin Aktif" : "Tampilkan Semua"}
        </span>
      </div>

      <table border="1" cellPadding="15" style={{ borderCollapse: "collapse", width: "100%", marginTop: "10px" }}>
        <thead style={{ backgroundColor: "#17a2b8", color: "white" }}>
          <tr>
            <th>ID</th>
            <th>Persentase (%)</th>
            <th>Status</th>
            <th>ID User Pembuat</th>
            <th>Tanggal Dibuat</th>
          </tr>
        </thead>
        <tbody>
          {/* 4. Gunakan filteredData */}
          {filteredData.map((item) => (
            <tr key={item.idmargin_penjualan} style={{ opacity: item.status === 1 ? 1 : 0.5 }}>
              <td style={{ textAlign: "center" }}>{item.idmargin_penjualan}</td>
              <td style={{ textAlign: "center", fontWeight: "bold" }}>{item.persen}%</td>
              <td style={{ textAlign: "center" }}>
                <span style={{
                    padding: "5px 12px",
                    borderRadius: "20px",
                    fontSize: "12px",
                    fontWeight: "bold",
                    backgroundColor: item.status === 1 ? "#d4edda" : "#f8d7da",
                    color: item.status === 1 ? "#155724" : "#721c24"
                }}>
                  {item.status === 1 ? "AKTIF" : "NON-AKTIF"}
                </span>
              </td>
              <td style={{ textAlign: "center" }}>{item.iduser}</td>
              <td style={{ textAlign: "center" }}>{new Date(item.created_at).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MarginPenjualan;