import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function InputPenerimaan() {
    const navigate = useNavigate();
    
    // State Data Master
    const [pengadaanList, setPengadaanList] = useState([]); 
    
    // State Barang (INI YANG AKAN BERUBAH-UBAH SESUAI PO)
    const [listBarangPO, setListBarangPO] = useState([]); 

    // State Form
    const [selectedPengadaan, setSelectedPengadaan] = useState('');
    const [keranjang, setKeranjang] = useState([]); 
    
    // State Input Kecil
    const [inputIdBarang, setInputIdBarang] = useState('');
    const [inputQty, setInputQty] = useState(1);
    const [inputHarga, setInputHarga] = useState(0);
    const [maxQty, setMaxQty] = useState(0); // Untuk info user (Batas Pesanan)

    // 1. Ambil daftar PO saat halaman dibuka
    useEffect(() => {
        axios.get('http://localhost:3001/api/pengadaan').then(res => setPengadaanList(res.data));
    }, []);

    // 2. FUNGSI BARU: Saat PO dipilih, ambil detail barangnya
    const handlePilihPO = async (e) => {
        const idPO = e.target.value;
        setSelectedPengadaan(idPO);
        
        // Reset form barang
        setListBarangPO([]);
        setInputIdBarang('');
        setInputHarga(0);
        setInputQty(1);

        if (idPO) {
            try {
                // Panggil API baru yang kita buat di server.js
                const response = await axios.get(`http://localhost:3001/api/pengadaan/${idPO}/detail`);
                setListBarangPO(response.data);
            } catch (error) {
                console.error("Gagal ambil detail PO:", error);
            }
        }
    };

    // 3. Auto-fill Harga & Validasi saat Barang dipilih
    const handlePilihBarang = (e) => {
        const val = e.target.value;
        setInputIdBarang(val);
        
        // Cari barang DARI LIST PO (Bukan list global)
        const target = listBarangPO.find(b => b.idbarang == val);
        
        if(target) {
            setInputHarga(target.harga_beli); // Harga otomatis sesuai PO
            setMaxQty(target.qty_pesan);      // Simpan info jumlah pesanan
            setInputQty(target.qty_pesan);    // Default qty disamakan dengan pesanan
        } else {
            setInputHarga(0);
            setMaxQty(0);
        }
    };

    const tambahItem = () => {
        const itemBarang = listBarangPO.find(b => b.idbarang == inputIdBarang);
        if (!itemBarang) return;

        if(parseInt(inputQty) <= 0) {
            alert("Jumlah harus lebih dari 0");
            return;
        }

        const item = {
            idbarang: itemBarang.idbarang,
            nama: itemBarang.nama_barang,
            jumlah_terima: parseInt(inputQty), 
            harga_satuan: parseInt(inputHarga),
            sub_total: parseInt(inputHarga) * parseInt(inputQty)
        };
        
        setKeranjang([...keranjang, item]);
        
        // Reset form kecil
        setInputIdBarang(''); // Reset dropdown barang agar user memilih lagi
        setInputQty(1);
        setInputHarga(0);
    };

    const simpanPenerimaan = async () => {
        try {
            await axios.post('http://localhost:3001/api/penerimaan', {
                iduser: 1, 
                idpengadaan: selectedPengadaan,
                items: keranjang
            });
            alert("Penerimaan Berhasil! Stok Barang Bertambah.");
            navigate('/penerimaan'); 
        } catch (error) {
            alert("Gagal menyimpan: " + (error.response?.data?.error || error.message));
        }
    };

    return (
        <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
            <button onClick={() => navigate('/penerimaan')} style={{ marginBottom: "20px", cursor: "pointer", padding: "8px 12px" }}>
                &larr; Kembali
            </button>

            <h2>Input Penerimaan Barang</h2>
            <p style={{ color: "#666", fontSize: "14px" }}>
                Barang yang muncul hanya yang ada di dalam PO tersebut.
            </p>

            {/* BAGIAN 1: PILIH PO */}
            <div style={{ marginBottom: "20px", padding: "15px", border: "1px solid #ddd", borderRadius: "8px", backgroundColor: "#fff" }}>
                <label style={{ fontWeight: "bold", display: "block", marginBottom: "8px" }}>
                    1. Referensi No. Pengadaan (PO):
                </label>
                <select 
                    onChange={handlePilihPO} // PANGGIL FUNGSI BARU DI SINI
                    style={{ width: "100%", padding: "8px", fontSize: "16px" }}
                    value={selectedPengadaan}
                >
                    <option value="">-- Pilih ID Pengadaan --</option>
                    {pengadaanList.map(p => (
                        <option key={p.idpengadaan} value={p.idpengadaan}>
                            ID: {p.idpengadaan} (Vendor ID: {p.vendor_idvendor}) - Total: Rp {p.total_nilai?.toLocaleString()}
                        </option>
                    ))}
                </select>
            </div>

            {/* BAGIAN 2: PILIH BARANG (HANYA MUNCUL JIKA SUDAH PILIH PO) */}
            {selectedPengadaan && (
                <div style={{ marginBottom: "20px", padding: "20px", border: "1px solid #ccc", borderRadius: "8px", backgroundColor: "#e8f5e9" }}>
                    <h4 style={{ marginTop: 0, marginBottom: "15px", borderBottom: "2px solid #ddd", paddingBottom: "10px" }}>
                        2. Cek Barang yang Datang
                    </h4>

                    <div style={{ marginBottom: "15px" }}>
                        <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Barang Diterima:</label>
                        <select 
                            onChange={handlePilihBarang} 
                            style={{ width: "100%", padding: "8px" }}
                            value={inputIdBarang}
                        >
                            <option value="">-- Pilih Barang dari PO ini --</option>
                            {/* MAPPING DARI listBarangPO, BUKAN BARANG GLOBAL */}
                            {listBarangPO.map(b => (
                                <option key={b.idbarang} value={b.idbarang}>
                                    {b.nama_barang} ({b.nama_satuan}) - Dipesan: {b.qty_pesan}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div style={{ display: "flex", gap: "20px" }}>
                        <div style={{ flex: 1 }}>
                            <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Jumlah Diterima:</label>
                            <input 
                                type="number" 
                                min="1"
                                value={inputQty} 
                                onChange={e => setInputQty(e.target.value)} 
                                style={{ width: "100%", padding: "8px", boxSizing: "border-box" }}
                            />
                            {maxQty > 0 && <small style={{color: 'green'}}>Sesuai Pesanan: {maxQty}</small>}
                        </div>

                        <div style={{ flex: 1 }}>
                            <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Harga (Sesuai PO):</label>
                            <input 
                                type="number" 
                                readOnly // SAYA KUNCI SUPAYA TIDAK BISA DIEDIT (Agar sesuai PO)
                                style={{ backgroundColor: "#eee", width: "100%", padding: "8px", boxSizing: "border-box" }}
                                value={inputHarga} 
                            />
                             <small>Harga terkunci sesuai kesepakatan PO.</small>
                        </div>
                    </div>

                    <button 
                        onClick={tambahItem} 
                        style={{ marginTop: "15px", padding: "10px 20px", background: "#28a745", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: "bold" }}
                    >
                        + Masukkan ke List
                    </button>
                </div>
            )}

            {/* TABEL PREVIEW */}
            {keranjang.length > 0 && (
                <table border="1" style={{ width: '100%', borderCollapse: 'collapse', marginBottom: "20px" }}>
                    <thead style={{ backgroundColor: "#17a2b8", color: "white" }}>
                        <tr>
                            <th style={{ padding: "10px" }}>Barang</th>
                            <th style={{ padding: "10px" }}>Qty Terima</th>
                            <th style={{ padding: "10px" }}>Harga</th>
                            <th style={{ padding: "10px" }}>Subtotal</th>
                        </tr>
                    </thead>
                    <tbody>
                        {keranjang.map((k, idx) => (
                            <tr key={idx}>
                                <td style={{ padding: "8px" }}>{k.nama}</td>
                                <td style={{ textAlign: "center", padding: "8px" }}>{k.jumlah_terima}</td>
                                <td style={{ textAlign: "right", padding: "8px" }}>Rp {k.harga_satuan.toLocaleString()}</td>
                                <td style={{ textAlign: "right", padding: "8px" }}>Rp {k.sub_total.toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            <div style={{ textAlign: "right" }}>
                <button 
                    onClick={simpanPenerimaan} 
                    disabled={keranjang.length === 0 || !selectedPengadaan}
                    style={{ padding: '15px 30px', background: keranjang.length > 0 && selectedPengadaan ? "green" : "#ccc", color: 'white', border: 'none', borderRadius: "5px", cursor: keranjang.length > 0 && selectedPengadaan ? "pointer" : "not-allowed", fontSize: "18px", fontWeight: "bold" }}
                >
                    PROSES MASUK GUDANG
                </button>
            </div>
        </div>
    );
}

export default InputPenerimaan;