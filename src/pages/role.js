import React, { useState, useEffect, use } from 'react';
import axios from 'axios';

function Role() {
  const [role, setRole] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3001/api/role')
      .then(res => setRole(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
        <h2>Daftar Role</h2>
        <table border="1" cellPadding="15" style={{ borderCollapse: "collapse", width: "100%", marginTop: "10px" }}>
            <thead style={{ backgroundColor: "#343a40", color: "white" }}> {/* Warna Abu-abu Gelap */}
          <tr>
            <th>ID Role</th>
            <th>Nama Role</th>
          </tr>
        </thead>
        <tbody>
          {role.map((item) => (
            <tr key={item.idrole}>
              <td style={{ textAlign: "center" }}>{item.idrole}</td>
              <td style={{ textAlign: "center" }}>{item.nama_role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Role;