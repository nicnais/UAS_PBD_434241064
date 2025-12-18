import React, { useState, useEffect, use } from 'react';
import axios from 'axios';

function Satuan() {
  const [Satuan, setSatuan] = useState([]);
  const [showActiveOnly, setShowActiveOnly] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:3001/api/satuan')
      .then(res => setSatuan(res.data))
      .catch(err => console.error(err));
  }, []);

    const filteredData = showActiveOnly 
    ? Satuan.filter(item => item.STATUS === 1)
    : Satuan;

  return (
    <div>
        <h2>Daftar Satuan</h2>
        <div className="switch-container">
        <label className="switch">
          <input 
            type="checkbox" 
            checked={showActiveOnly}
            onChange={() => setShowActiveOnly(!showActiveOnly)}
          />
          <span className="slider"></span>
        </label>
        <span>
          {showActiveOnly ? <b>Menampilkan Satuan Aktif</b> : "Menampilkan Semua Vendor"}
        </span>
      </div>

        <table border="1" cellPadding="15" style={{ borderCollapse: "collapse", width: "100%", marginTop: "10px" }}>
        <thead style={{ backgroundColor: "#28a745", color: "white" }}> {/* Warna Hijau */}
          <tr>
            <th>ID Satuan</th>
            <th>Nama Satuan</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.map((item) => (
            <tr key={item.idsatuan}> 
              <td style={{ textAlign: "center" }}>{item.idsatuan}</td>
              <td>{item.nama_satuan}</td>
              <td style={{ textAlign: "center" }}>{item.STATUS === 1 ? "Aktif" : "Tidak Aktif"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Satuan;