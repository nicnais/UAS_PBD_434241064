import React, { useState, useEffect } from "react";
import axios from "axios";

function KartuStok() {
  // State 1: Riwayat Transaksi (Tabel Bawah)
  const [kartuStok, setKartuStok] = useState([]);
  
  // State 2: Dashboard Summary (Kotak Atas)
  const [dashboardStok, setDashboardStok] = useState([]);
  
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    ambilData();
  }, []);

  const ambilData = async () => {
    try {
      // Panggil 2 API sekaligus
      const reqRiwayat = axios.get("http://localhost:3001/api/kartustok");
      const reqDashboard = axios.get("http://localhost:3001/api/stok-dashboard");

      // Tunggu keduanya selesai
      const [resRiwayat, resDashboard] = await Promise.all([reqRiwayat, reqDashboard]);

      setKartuStok(resRiwayat.data);
      setDashboardStok(resDashboard.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      
      {/* --- BAGIAN 1: DASHBOARD (KOTAK RINGKASAN) --- */}
      <h2>Dashboard Stok Gudang</h2>
      <div style={{ display: "flex", gap: "15px", flexWrap: "wrap", marginBottom: "30px" }}>
        {dashboardStok.map((item) => (
          <div 
            key={item.idbarang}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "15px",
              width: "200px",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
              backgroundColor: item.sisa_stok <= 0 ? "#ffebee" : "#e8f5e9", // Merah muda jika kosong, Hijau muda jika ada
              borderLeft: item.sisa_stok <= 0 ? "5px solid red" : "5px solid green"
            }}
          >
            <h4 style={{ margin: "0 0 10px 0", color: "#555" }}>{item.nama_barang}</h4>
            <div style={{ display: "flex", alignItems: "baseline" }}>
              <span style={{ fontSize: "28px", fontWeight: "bold", color: "#333" }}>
                {item.sisa_stok}
              </span>
              <span style={{ marginLeft: "5px", color: "#666" }}>
                {item.nama_satuan}
              </span>
            </div>
            {item.sisa_stok <= 0 && <small style={{ color: "red", fontWeight: "bold" }}>STOK HABIS!</small>}
          </div>
        ))}
      </div>

      <hr style={{ margin: "30px 0", border: "0", borderTop: "1px solid #ccc" }} />

      {/* --- BAGIAN 2: TABEL RIWAYAT TRANSAKSI (CODE LAMA ANDA) --- */}
      <h2>Riwayat Mutasi Barang (Log)</h2>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ backgroundColor: "#28a745", color: "white" }}>
            <tr>
              <th>ID</th>
              <th>Jenis</th>
              <th>Masuk</th>
              <th>Keluar</th>
              <th>Sisa Stok</th>
              <th>ID Satuan</th>
              <th>ID Barang</th>
            </tr>
          </thead>
          <tbody>
            {kartuStok.map((item) => (
              <tr key={item.idkartu_stok}>
                <td style={{ textAlign: "center" }}>{item.idkartu_stok}</td>
                
                {/* Mempercantik tampilan Jenis Transaksi */}
                <td style={{ textAlign: "center" }}>
                    {item.jenis_transaksi === 'M' ? 
                        <span style={{color:'green', fontWeight:'bold'}}>Masuk</span> : 
                        <span style={{color:'red', fontWeight:'bold'}}>Keluar</span>
                    }
                </td>
                
                <td style={{ textAlign: "center" }}>{item.masuk}</td>
                <td style={{ textAlign: "center" }}>{item.keluar}</td>
                <td style={{ textAlign: "center", fontWeight: "bold" }}>{item.stok}</td>
                <td style={{ textAlign: "center" }}>{item.idsatuan}</td>
                <td style={{ textAlign: "center" }}>{item.idbarang}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default KartuStok;