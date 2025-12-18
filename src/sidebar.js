import React from 'react';
import { Link } from 'react-router-dom';

// Menerima prop 'onLogout' dari App.js
function Sidebar({ onLogout }) {
  
  // Style CSS
  const styleSidebar = {
    width: '200px',
    height: '100vh', // Tinggi penuh
    backgroundColor: '#333',
    color: '#fff',
    padding: '20px',
    position: 'fixed',
    left: 0,
    top: 0
  };

  const styleLink = {
    display: 'block',
    color: 'white',
    textDecoration: 'none',
    padding: '10px',
    marginBottom: '5px',
    borderBottom: '1px solid #555'
  };

  return (
    <div style={styleSidebar}>
      <h3>Menu Admin</h3>
      <nav>
        <Link to="/" style={styleLink}>Dashboard</Link>
        
        {/* Menu Data Master */}
        <Link to="/barang" style={styleLink}>Barang</Link>
        <Link to="/vendor" style={styleLink}>Vendor</Link>
        <Link to="/satuan" style={styleLink}>Satuan</Link>
        <Link to="/role" style={styleLink}>Role</Link>
        <Link to="/margin_penjualan" style={styleLink}>Margin Penjualan</Link>
        <Link to="/kartustok" style={styleLink}>Kartu Stok</Link>

        {/* Menu Transaksi */}
        <Link to="/pengadaan" style={styleLink}>Pengadaan</Link>
        <Link to="/penerimaan" style={styleLink}>Penerimaan</Link>
        <Link to="/penjualan" style={styleLink}>Penjualan</Link>
      </nav>

      {/* Tombol Logout */}
      <button 
        onClick={onLogout} 
        style={{
            marginTop: "50px", 
            width: "100%", 
            padding: "10px", 
            background: "#dc3545", // Warna Merah
            color: "white", 
            border: "none", 
            cursor: "pointer",
            fontWeight: "bold"
        }}
      >
        LOGOUT
      </button>
    </div>
  );
}

export default Sidebar;