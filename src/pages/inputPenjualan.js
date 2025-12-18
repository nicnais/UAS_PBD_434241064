import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function InputPenjualan() {
    const navigate = useNavigate();
    const [barang, setBarang] = useState([]);
    const [keranjang, setKeranjang] = useState([]);
    const [inputIdBarang, setInputIdBarang] = useState('');
    const [inputQty, setInputQty] = useState(1);
    const [inputHarga, setInputHarga] = useState(0);
    const [maxStok, setMaxStok] = useState(0);

    // 1. Ambil Data Barang
    useEffect(() => {
        axios.get('http://localhost:3001/api/barang')
            .then(res => setBarang(res.data))
            .catch(err => console.error(err));
    }, []);

    // 2. Fungsi Auto-fill Harga Jual
    const handlePilihBarang = (e) => {
        const val = e.target.value;
        setInputIdBarang(val);
        
        const target = barang.find(b => b.idbarang == val);
        if(target) {
            setInputHarga(target.harga);
            setMaxStok(target.stok_tersedia);
        } else {
            setInputHarga(0);
            setMaxStok(0);
        }
    };

    const tambahItem = () => {
        const itemBarang = barang.find(b => b.idbarang == inputIdBarang);
        if (!itemBarang) return;

        if(parseInt(inputQty) <= 0) {
            alert("Jumlah harus lebih dari 0");
            return;
        }

        if(parseInt(inputQty) > maxStok) {
            alert(`Stok tidak cukup! Sisa: ${maxStok}`);
            return;
        }

        const item = {
            idbarang: itemBarang.idbarang,
            nama: itemBarang.nama_barang,
            harga: parseInt(inputHarga),
            jumlah: parseInt(inputQty),
            subtotal: parseInt(inputHarga) * parseInt(inputQty)
        };
        
        setKeranjang([...keranjang, item]);
        
        // Reset Qty ke 1, tapi biarkan Harga tetap
        setInputQty(1);
    };

    // 4. Hapus Item dari Keranjang (Fitur Tambahan)
    const hapusItem = (index) => {
        const newKeranjang = [...keranjang];
        newKeranjang.splice(index, 1);
        setKeranjang(newKeranjang);
    };

    // 5. Simpan Transaksi (POST)
    const simpanTransaksi = async () => {
        try {
            await axios.post('http://localhost:3001/api/transaksi', {
                iduser: 1, // Hardcode user kasir
                items: keranjang
            });
            
            alert("Transaksi Berhasil Disimpan!");
            navigate('/penjualan'); // Kembali ke Tabel Penjualan
            
        } catch (error) {
            console.error(error);
            // Menangkap pesan error dari Trigger Database (Stok Kurang)
            const pesanError = error.response?.data?.error || error.message;
            alert("GAGAL MENYIMPAN: \n" + pesanError);
        }
    };

    // Hitung Total Bayar untuk preview
    const totalBayar = keranjang.reduce((acc, item) => acc + item.subtotal, 0);

    return (
        <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
            {/* Tombol Kembali */}
            <button 
                onClick={() => navigate('/penjualan')} 
                style={{ marginBottom: "20px", cursor: "pointer", padding: "8px 12px" }}
            >
                &larr; Kembali ke Daftar Penjualan
            </button>

            <h2>Input Transaksi Penjualan (Kasir)</h2>
            <p style={{ color: "#666", fontSize: "14px" }}>
                Pastikan stok tersedia. Trigger database akan menolak jika stok kurang.
            </p>

            {/* --- BAGIAN 1: INPUT BARANG --- */}
            <div style={{ marginBottom: "20px", padding: "20px", border: "1px solid #ccc", borderRadius: "8px", backgroundColor: "#e3f2fd" }}>
                <h4 style={{ marginTop: 0, marginBottom: "15px", borderBottom: "2px solid #ddd", paddingBottom: "10px" }}>
                    Input Barang Belanjaan
                </h4>

                {/* Pilih Barang */}
                <div style={{ marginBottom: "15px" }}>
                    <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Pilih Produk:</label>
                    {/* Di bagian <select> */}
                        <select 
                            onChange={handlePilihBarang} 
                            style={{ width: "100%", padding: "8px" }}
                            value={inputIdBarang}
                        >
                            <option value="">-- Cari Barang --</option>
                            {barang.map(b => (
                                <option 
                                    key={b.idbarang} 
                                    value={b.idbarang}
                                    disabled={b.stok_tersedia <= 0} // Fitur Ekstra: Disable jika stok habis
                                    style={{ color: b.stok_tersedia <= 0 ? 'red' : 'black' }}
                                >
                            {b.nama_barang} | Stok: {b.stok_tersedia} {b.nama_satuan} | Rp {b.harga.toLocaleString()}
                            </option>
                            ))}
                        </select>
                </div>
                
                {/* Qty & Harga */}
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
                    </div>

                    <div style={{ flex: 1 }}>
                        <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Harga Jual (Rp):</label>
                        <input 
                            type="number" 
                            min="0"
                            value={inputHarga} 
                            onChange={e => setInputHarga(e.target.value)} 
                            style={{ width: "100%", padding: "8px", boxSizing: "border-box" }}
                        />
                    </div>
                </div>

                <button 
                    onClick={tambahItem} 
                    style={{ 
                        marginTop: "15px", 
                        padding: "10px 20px", 
                        background: "#007bff", 
                        color: "white", 
                        border: "none", 
                        borderRadius: "5px",
                        cursor: "pointer", 
                        fontWeight: "bold"
                    }}
                >
                    + Masukkan Keranjang
                </button>
            </div>

            {/* --- BAGIAN 2: KERANJANG BELANJA --- */}
            <h3>Keranjang Belanja</h3>
            {keranjang.length === 0 ? (
                <p style={{ fontStyle: "italic", color: "gray" }}>Keranjang masih kosong.</p>
            ) : (
                <table border="1" style={{ width: '100%', borderCollapse: 'collapse', marginBottom: "20px" }}>
                    <thead style={{ backgroundColor: "#343a40", color: "white" }}>
                        <tr>
                            <th style={{ padding: "10px" }}>Produk</th>
                            <th style={{ padding: "10px" }}>Qty</th>
                            <th style={{ padding: "10px" }}>Harga</th>
                            <th style={{ padding: "10px" }}>Subtotal</th>
                            <th style={{ padding: "10px" }}>Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {keranjang.map((k, idx) => (
                            <tr key={idx}>
                                <td style={{ padding: "8px" }}>{k.nama}</td>
                                <td style={{ textAlign: "center", padding: "8px" }}>{k.jumlah}</td>
                                <td style={{ textAlign: "right", padding: "8px" }}>Rp {k.harga.toLocaleString()}</td>
                                <td style={{ textAlign: "right", padding: "8px" }}>Rp {k.subtotal.toLocaleString()}</td>
                                <td style={{ textAlign: "center", padding: "8px" }}>
                                    <button onClick={() => hapusItem(idx)} style={{ color: "red", cursor: "pointer" }}>Hapus</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                    <tfoot>
                        <tr style={{ backgroundColor: "#f8f9fa", fontWeight: "bold", fontSize: "18px" }}>
                            <td colSpan="3" style={{ textAlign: "right", padding: "15px" }}>TOTAL BAYAR:</td>
                            <td style={{ textAlign: "right", padding: "15px", color: "blue" }}>
                                Rp {totalBayar.toLocaleString()}
                            </td>
                            <td></td>
                        </tr>
                    </tfoot>
                </table>
            )}

            {/* --- BAGIAN 3: TOMBOL PROSES --- */}
            <div style={{ textAlign: "right" }}>
                <button 
                    onClick={simpanTransaksi} 
                    disabled={keranjang.length === 0}
                    style={{ 
                        padding: '15px 40px', 
                        background: keranjang.length > 0 ? "#28a745" : "#ccc", 
                        color: 'white', 
                        border: 'none', 
                        borderRadius: "5px",
                        cursor: keranjang.length > 0 ? "pointer" : "not-allowed",
                        fontSize: "20px",
                        fontWeight: "bold"
                    }}
                >
                    BAYAR & SIMPAN
                </button>
            </div>
        </div>
    );
}

export default InputPenjualan;