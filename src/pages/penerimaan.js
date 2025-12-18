import React, { useState, useEffect, use } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Penerimaan() {
    const [penerimaan, setPenerimaan] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        axios.get('http://localhost:3001/api/penerimaan')
            .then(res => setPenerimaan(res.data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h2>Daftar Penerimaan</h2>
                <button 
                    onClick={() => navigate('/penerimaan/baru')}
                    style={{ padding: "10px 20px", background: "#28a745", color: "white", border: "none", cursor: "pointer" }}
                >
                    + Buat Penerimaan Baru
                </button>
            </div>
            <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%", marginTop: "20px" }}>
                <thead style={{ backgroundColor: "#df10dfff", color: "white" }}>
                    <tr>
                        <th>ID</th>
                        <th>ID Pengadaan</th>
                        <th>ID User</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {penerimaan.map((item) => (
                        <tr key={item.idpenerimaan}> 
                            <td style={{ textAlign: "center" }}>{item.idpenerimaan}</td>
                            <td style={{ textAlign: "center" }}>{item.idpengadaan}</td>
                            <td style={{ textAlign: "center" }}>{item.iduser}</td>
                            <td style={{ textAlign: "center" }}>{item.status}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Penerimaan;