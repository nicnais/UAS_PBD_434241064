import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

// Kita menerima 'props' bernama setLoginStatus dari App.js
function Login({ setLoginStatus }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [errorMsg, setErrorMsg] = useState("");
    
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault(); // Mencegah reload halaman
        setErrorMsg("");

        try {
            const response = await axios.post('http://localhost:3001/api/login', {
                username: username,
                password: password
            });

            if (response.data.status) {
                // 1. Simpan data user ke LocalStorage (agar saat direfresh tidak logout)
                localStorage.setItem("userLocal", JSON.stringify(response.data.data));
                
                // 2. Ubah status di App.js menjadi true
                setLoginStatus(true);
                
                // 3. Pindah ke halaman utama
                navigate("/"); 
            }
        } catch (error) {
            // Tangkap pesan error dari backend (401)
            if (error.response) {
                setErrorMsg(error.response.data.message);
            } else {
                setErrorMsg("Tidak dapat terhubung ke server");
            }
        }
    };

    // Styling sederhana agar form ada di tengah
    const styles = {
        container: {
            display: "flex", justifyContent: "center", alignItems: "center",
            height: "100vh", backgroundColor: "#f0f2f5"
        },
        formBox: {
            padding: "40px", backgroundColor: "white", borderRadius: "10px",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)", width: "300px", textAlign: "center"
        },
        input: {
            width: "100%", padding: "10px", marginBottom: "15px",
            boxSizing: "border-box" // Agar padding tidak melebarkan input
        },
        button: {
            width: "100%", padding: "10px", backgroundColor: "#007bff",
            color: "white", border: "none", cursor: "pointer", fontSize: "16px"
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.formBox}>
                <h2>Login Sistem</h2>
                {errorMsg && <p style={{color: 'red'}}>{errorMsg}</p>}
                
                <form onSubmit={handleLogin}>
                    <input 
                        type="text" 
                        placeholder="Username" 
                        style={styles.input}
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                    <input 
                        type="password" 
                        placeholder="Password" 
                        style={styles.input}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <button type="submit" style={styles.button}>MASUK</button>
                </form>
            </div>
        </div>
    );
}

export default Login;