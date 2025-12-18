import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function InputPengadaan() {
    const navigate = useNavigate();
    
    const [vendors, setVendors] = useState([]);
    const [barang, setBarang] = useState([]);
    
    const [selectedVendor, setSelectedVendor] = useState('');
    const [keranjang, setKeranjang] = useState([]);
    const [inputIdBarang, setInputIdBarang] = useState('');
    const [inputQty, setInputQty] = useState(1);
    const [inputHarga, setInputHarga] = useState(0);

    useEffect(() => {
        axios.get('http://localhost:3001/api/vendor').then(res => setVendors(res.data));
        axios.get('http://localhost:3001/api/barang').then(res => setBarang(res.data));
    }, []);

    const tambahItem = () => {
        const itemBarang = barang.find(b => b.idbarang == inputIdBarang);
        if (!itemBarang) return;

        if (parseInt(inputQty) <= 0 || parseInt(inputHarga) <= 0) {
            alert("Qty dan Harga harus lebih dari 0");
            return;
        }

        const item = {
            idbarang: itemBarang.idbarang,
            nama: itemBarang.nama_barang,
            harga_satuan: parseInt(inputHarga),
            jumlah: parseInt(inputQty),
            sub_total: parseInt(inputHarga) * parseInt(inputQty)
        };
        setKeranjang([...keranjang, item]);
    };

    const simpanPengadaan = async () => {
        try {
            await axios.post('http://localhost:3001/api/pengadaan', {
                iduser: 1, 
                idvendor: selectedVendor,
                ppn: 11, 
                items: keranjang
            });
            alert("Pengadaan berhasil disimpan!");
            
            // 3. REDIRECT SETELAH SUKSES
            navigate('/pengadaan'); 
            
        } catch (error) {
            alert("Gagal menyimpan: " + error.message);
        }
    };

    // Fungsi khusus saat dropdown barang berubah
    const handlePilihBarang = (e) => {
        const idBarangDipilih = e.target.value;
        
        // 1. Simpan ID ke state (agar form tahu barang apa yang dipilih)
        setInputIdBarang(idBarangDipilih);

        // 2. Cari data lengkap barang tersebut dari list 'barang'
        const itemYangDipilih = barang.find(b => b.idbarang == idBarangDipilih);

        // 3. Jika ketemu, otomatis isi state 'inputHarga' dengan harga dari database
        if (itemYangDipilih) {
            setInputHarga(itemYangDipilih.harga);
        } else {
            setInputHarga(0); // Reset ke 0 jika user memilih opsi default "--Pilih--"
        }
    };

    return (
        <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
            {/* Tombol Kembali */}
            <button 
                onClick={() => navigate('/pengadaan')} 
                style={{ marginBottom: "20px", cursor: "pointer", padding: "8px 12px" }}
            >
                &larr; Kembali ke Daftar Pengadaan
            </button>

            <h2>Input Pengadaan Baru (Purchase Order)</h2>
            <p style={{ color: "#666", fontSize: "14px" }}>Silakan isi form di bawah ini untuk membuat pesanan ke vendor.</p>

            {/* --- BAGIAN 1: PILIH VENDOR --- */}
            <div style={{ marginBottom: "20px", padding: "15px", border: "1px solid #ddd", borderRadius: "8px", backgroundColor: "#fff" }}>
                <label style={{ fontWeight: "bold", display: "block", marginBottom: "8px" }}>
                    1. Pilih Vendor (Supplier):
                </label>
                <select 
                    onChange={e => setSelectedVendor(e.target.value)}
                    style={{ width: "100%", padding: "8px", fontSize: "16px" }}
                    value={selectedVendor}
                >
                    <option value="">-- Klik untuk memilih Vendor --</option>
                    {vendors.map(v => (
                        <option key={v.idvendor} value={v.idvendor}>
                            {v.nama_vendor} (Hukum: {v.badan_hukum})
                        </option>
                    ))}
                </select>
            </div>

            {/* --- BAGIAN 2: FORM TAMBAH BARANG (DETAIL) --- */}
            <div style={{ marginBottom: "20px", padding: "20px", border: "1px solid #ccc", borderRadius: "8px", backgroundColor: "#f9f9f9" }}>
                <h4 style={{ marginTop: 0, marginBottom: "15px", borderBottom: "2px solid #ddd", paddingBottom: "10px" }}>
                    2. Input Barang yang Dipesan
                </h4>

                {/* Baris 1: Pilih Produk */}
                <div style={{ marginBottom: "15px" }}>
                    <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Nama Barang:</label>
                    <select 
                        onChange={handlePilihBarang}
                        style={{ width: "100%", padding: "8px" }}
                        value={inputIdBarang}
                    >
                        <option value="">-- Pilih Barang --</option>
                        {barang.map(b => (
                            <option key={b.idbarang} value={b.idbarang}>
                                {b.nama_barang} ({b.nama_satuan})
                            </option>
                        ))}
                    </select>
                </div>

                {/* Baris 2: Qty dan Harga (Sejajar) */}
                <div style={{ display: "flex", gap: "20px" }}>
                    <div style={{ flex: 1 }}>
                        <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Jumlah (Qty):</label>
                        <input 
                            type="number" 
                            min="1"
                            value={inputQty} 
                            onChange={e => setInputQty(e.target.value)} 
                            style={{ width: "100%", padding: "8px", boxSizing: "border-box" }}
                        />
                        <small style={{ color: "#666" }}>Contoh: 10, 50, 100</small>
                    </div>

                    <div style={{ flex: 1 }}>
                        <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Harga Beli Satuan (Rp):</label>
                        <input 
                            type="number" 
                            min="0"
                            value={inputHarga} 
                            onChange={e => setInputHarga(e.target.value)} 
                            style={{ width: "100%", padding: "8px", boxSizing: "border-box" }}
                        />
                        <small style={{ color: "#666" }}>Harga per item, bukan total.</small>
                    </div>
                </div>

                {/* Tombol Tambah Item */}
                <button 
                    onClick={tambahItem} 
                    style={{ 
                        marginTop: "15px", 
                        padding: "10px 20px", 
                        background: "#28a745", 
                        color: "white", 
                        border: "none", 
                        borderRadius: "5px",
                        cursor: "pointer",
                        fontWeight: "bold"
                    }}
                >
                    + Masukkan ke Daftar Pesanan
                </button>
            </div>

            {/* --- BAGIAN 3: TABEL PREVIEW (KERANJANG) --- */}
            <h3>3. Daftar Pesanan Sementara (Detail Pengadaan)</h3>
            {keranjang.length === 0 ? (
                <p style={{ fontStyle: "italic", color: "red" }}>Belum ada barang yang dimasukkan.</p>
            ) : (
                <table border="1" style={{ width: '100%', borderCollapse: 'collapse', marginBottom: "20px" }}>
                    <thead style={{ backgroundColor: "#007bff", color: "white" }}>
                        <tr>
                            <th style={{ padding: "10px" }}>No</th>
                            <th style={{ padding: "10px" }}>Nama Barang</th>
                            <th style={{ padding: "10px" }}>Qty</th>
                            <th style={{ padding: "10px" }}>Harga Satuan</th>
                            <th style={{ padding: "10px" }}>Subtotal</th>
                        </tr>
                    </thead>
                    <tbody>
                        {keranjang.map((k, idx) => (
                            <tr key={idx}>
                                <td style={{ textAlign: "center", padding: "8px" }}>{idx + 1}</td>
                                <td style={{ padding: "8px" }}>{k.nama}</td>
                                <td style={{ textAlign: "center", padding: "8px" }}>{k.jumlah}</td>
                                <td style={{ textAlign: "right", padding: "8px" }}>Rp {k.harga_satuan.toLocaleString()}</td>
                                <td style={{ textAlign: "right", padding: "8px" }}>Rp {k.sub_total.toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                    {/* Baris Total Keseluruhan */}
                    <tfoot>
                        <tr style={{ backgroundColor: "#f0f0f0", fontWeight: "bold" }}>
                            <td colSpan="4" style={{ textAlign: "right", padding: "10px" }}>Total Estimasi:</td>
                            <td style={{ textAlign: "right", padding: "10px" }}>
                                Rp {keranjang.reduce((acc, item) => acc + item.sub_total, 0).toLocaleString()}
                            </td>
                        </tr>
                    </tfoot>
                </table>
            )}

            {/* --- BAGIAN 4: TOMBOL SIMPAN UTAMA --- */}
            <div style={{ textAlign: "right" }}>
                <button 
                    onClick={simpanPengadaan} 
                    disabled={keranjang.length === 0 || !selectedVendor} // Tombol mati jika belum pilih vendor/barang
                    style={{ 
                        padding: '15px 30px', 
                        background: keranjang.length > 0 && selectedVendor ? "blue" : "#ccc", 
                        color: 'white', 
                        border: 'none', 
                        borderRadius: "5px",
                        cursor: keranjang.length > 0 && selectedVendor ? "pointer" : "not-allowed",
                        fontSize: "18px",
                        fontWeight: "bold"
                    }}
                >
                    SIMPAN SEMUA PENGADAAN
                </button>
            </div>
        </div>
    );
}

export default InputPengadaan;