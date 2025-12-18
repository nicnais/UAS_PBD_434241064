import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Vendor() {
  const [vendor, setVendor] = useState([]);
  const [showActiveOnly, setShowActiveOnly] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:3001/api/vendor')
      .then(res => setVendor(res.data))
      .catch(err => console.error(err));
  }, []);

  const filteredData = showActiveOnly 
    ? vendor.filter(item => item.STATUS === 'A')
    : vendor;

  return (
    <div style={{ padding: "30px", fontFamily: "Arial, sans-serif" }}>
      <h2 style={{ marginBottom: "20px" }}>Daftar Vendor</h2>
      
      {/* --- SWITCH MODERN START --- */}
      <div className="switch-wrapper">
        <label className="switch">
          <input 
            type="checkbox" 
            checked={showActiveOnly}
            onChange={() => setShowActiveOnly(!showActiveOnly)}
          />
          <span className="slider"></span>
        </label>
        
        {/* Teks Label yang berubah warna jika aktif */}
        <span 
            className="switch-label" 
            onClick={() => setShowActiveOnly(!showActiveOnly)}
            style={{ color: showActiveOnly ? "#28a745" : "#666" }} // Hijau jika aktif, Abu jika mati
        >
          {showActiveOnly ? "Hanya Vendor Aktif" : "Tampilkan Semua Data"}
        </span>
      </div>
      {/* --- SWITCH MODERN END --- */}

      <table border="1" cellPadding="15" style={{ width: "100%", borderCollapse: "collapse", borderRadius: "8px", overflow: "hidden", boxShadow: "0 4px 8px rgba(0,0,0,0.05)" }}>
        <thead style={{ backgroundColor: "#343a40", color: "white" }}>
          <tr>
            <th>ID</th>
            <th>Nama Vendor</th>
            <th style={{ textAlign: "center" }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.map(item => (
            <tr key={item.idvendor} style={{ backgroundColor: item.STATUS !== 'A' ? "#f9f9f9" : "white" }}>
              <td>{item.idvendor}</td>
              <td>{item.nama_vendor}</td>
              <td style={{ textAlign: "center" }}>
                {/* Badge Status yang lebih cantik */}
                <span style={{
                    padding: "5px 12px",
                    borderRadius: "20px",
                    fontSize: "12px",
                    fontWeight: "bold",
                    backgroundColor: item.STATUS === 'A' ? "#d4edda" : "#f8d7da",
                    color: item.STATUS === 'A' ? "#155724" : "#721c24"
                }}>
                  {item.STATUS === 'A' ? "AKTIF" : "NON-AKTIF"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Vendor;