import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Pengadaan() {
  const [pengadaan, setPengadaan] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:3001/api/pengadaan')
      .then(res => setPengadaan(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>Daftar Pengadaan</h2>
        <button 
          onClick={() => navigate('/pengadaan/baru')}
          style={{ padding: "10px 20px", background: "#28a745", color: "white", border: "none", cursor: "pointer" }}
        >
          + Buat Pengadaan Baru
        </button>
      </div>

      <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%", marginTop: "20px" }}>
        <thead style={{ backgroundColor: "#6c757d", color: "white" }}>
          <tr>
            <th>ID</th>
            <th>Vendor</th>
            <th>Total Nilai</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {pengadaan.map((item) => (
            <tr key={item.idpengadaan}> 
              <td style={{ textAlign: "center" }}>{item.idpengadaan}</td>
              <td style={{ textAlign: "center" }}>{item.vendor_idvendor}</td>
              <td style={{ textAlign: "right" }}>{item.total_nilai ? item.total_nilai.toLocaleString('id-ID') : 0}</td>
              <td style={{ textAlign: "center" }}>{item.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Pengadaan;