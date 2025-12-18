const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'projectpbd2'
});

db.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
    } else {
        console.log('Connected to database projectpbd2');
    }
});

// server.js

app.get('/api/barang', (req, res) => {
    const sql = `
        select * from viewbarang
    `; 

    db.query(sql, (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

app.get('/api/satuan', (req, res) => {
    const sql = 'SELECT * FROM viewsatuan';

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(results);
    });
});

app.get('/api/vendor', (req, res) => {
    const sql = 'SELECT * FROM viewvendor';

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(results);
    });
});

app.get('/api/role', (req, res) => {
    const sql = 'SELECT * FROM viewrole';

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(results);
    });
});

app.get('/api/pengadaan', (req, res) => {
    const sql = 'SELECT * FROM viewpengadaan';

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(results);
    });
});

app.get('/api/margin_penjualan', (req, res) => {
    const sql = 'SELECT * FROM viewmargin';

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(results);
    });
});

app.post('/api/pengadaan', async (req, res) => {
    const { iduser, idvendor, items, ppn } = req.body; 

    const promiseDb = db.promise();
    try {
        await promiseDb.beginTransaction();

        const subtotal_nilai = items.reduce((acc, item) => acc + item.sub_total, 0);
        const nilai_ppn = subtotal_nilai * (ppn / 100);
        const total_nilai = subtotal_nilai + nilai_ppn;

        const [header] = await promiseDb.query(
            `INSERT INTO pengadaan (user_iduser, vendor_idvendor, status, subtotal_nilai, ppn, total_nilai) 
             VALUES (?, ?, 'A', ?, ?, ?)`,
            [iduser, idvendor, subtotal_nilai, ppn, total_nilai]
        );
        const idPengadaan = header.insertId;

        for (const item of items) {
            await promiseDb.query(
                `INSERT INTO detail_pengadaan (idpengadaan, idbarang, harga_satuan, jumlah, sub_total) 
                 VALUES (?, ?, ?, ?, ?)`,
                [idPengadaan, item.idbarang, item.harga_satuan, item.jumlah, item.sub_total]
            );
        }

        await promiseDb.commit();
        res.json({ message: "Pengadaan Berhasil", id: idPengadaan });

    } catch (err) {
        await promiseDb.rollback();
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/penerimaan', (req, res) => {
    const sql = 'SELECT * FROM viewpenerimaan';

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(results);
    });
});

app.post('/api/penerimaan', async (req, res) => {
    const { iduser, idpengadaan, items } = req.body;

    const promiseDb = db.promise();
    try {
        await promiseDb.beginTransaction();

        const [header] = await promiseDb.query(
            `INSERT INTO penerimaan (idpengadaan, iduser, status) VALUES (?, ?, 'A')`,
            [idpengadaan, iduser]
        );
        const idPenerimaan = header.insertId;

        for (const item of items) {
            const sub_total = item.jumlah_terima * item.harga_satuan;
            
            await promiseDb.query(
                `INSERT INTO detail_penerimaan (idpenerimaan, barang_idbarang, jumlah_terima, harga_satuan_terima, sub_total_terima) 
                 VALUES (?, ?, ?, ?, ?)`,
                [idPenerimaan, item.idbarang, item.jumlah_terima, item.harga_satuan, sub_total]
            );
        }

        await promiseDb.commit();
        res.json({ message: "Penerimaan Berhasil & Stok Bertambah!", id: idPenerimaan });

    } catch (err) {
        await promiseDb.rollback();
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/penjualan', (req, res) => {
    const sql = 'SELECT * FROM viewpenjualan';

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(results);
    });
});


app.get('/api/pengadaan/:id/detail', (req, res) => {
    const idpengadaan = req.params.id;
    
    const sql = `
        SELECT 
            dp.idbarang, 
            b.nama AS nama_barang, 
            s.nama_satuan,
            dp.jumlah AS qty_pesan,
            dp.harga_satuan AS harga_beli
        FROM detail_pengadaan dp
        JOIN barang b ON dp.idbarang = b.idbarang
        JOIN satuan s ON b.idsatuan = s.idsatuan
        WHERE dp.idpengadaan = ?
    `;

    db.query(sql, [idpengadaan], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

app.post('/api/transaksi', async (req, res) => {
    const { iduser, items } = req.body; 

    if (!items || items.length === 0) {
        return res.status(400).json({ message: "Keranjang kosong!" });
    }

    const promiseDb = db.promise();

    try {
        await promiseDb.beginTransaction();

        const subtotal_nilai = items.reduce((acc, item) => acc + item.subtotal, 0);
        const ppn = subtotal_nilai * 0.1;
        const total_nilai = subtotal_nilai + ppn;

        const [header] = await promiseDb.query(
            `INSERT INTO penjualan (subtotal_nilai, ppn, total_nilai, iduser, idmargin_penjualan) 
             VALUES (?, ?, ?, ?, ?)`,
            [subtotal_nilai, 10, total_nilai, iduser, 1]
        );
        const idPenjualan = header.insertId;

        for (const item of items) {
            await promiseDb.query(
                `INSERT INTO detail_penjualan (harga_satuan, jumlah, subtotal, penjualan_idpenjualan, idbarang)
                 VALUES (?, ?, ?, ?, ?)`,
                [item.harga, item.jumlah, item.subtotal, idPenjualan, item.idbarang]
            );
        }

        await promiseDb.commit();
        res.json({ message: "Transaksi Berhasil", id: idPenjualan });

    } catch (error) {
        await promiseDb.rollback();
        console.error("Transaction Error:", error); 
        res.status(500).json({ error: error.sqlMessage || error.message }); 
    }
});

app.get('/api/kartustok', (req, res) => {
    const sql = "SELECT * FROM viewkartustok";
    db.query(sql, (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

app.get('/api/stok-dashboard', (req, res) => {
    const sql = `
        SELECT b.idbarang, 
            b.nama AS nama_barang,
            s.nama_satuan,
            cek_sisa_stok(b.idbarang) AS sisa_stok
        FROM barang b
        JOIN satuan s ON b.idsatuan = s.idsatuan
        ORDER BY b.nama ASC
    `;

    db.query(sql, (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

app.post('/api/login', (req, res) => {
    const { username, password } = req.body;

    const sql = "SELECT * FROM user WHERE username = ? AND password = ?";

    db.query(sql, [username, password], (err, result) => {
        if (err) return res.status(500).json(err);

        if (result.length > 0) {
            const user = result[0];
            res.json({
                status: true,
                message: "Login Berhasil",
                data: {
                    iduser: user.iduser,
                    username: user.username,
                    idrole: user.idrole
                }
            });
        } else {
            res.status(401).json({ status: false, message: "Username atau Password salah" });
        }
    });
});

app.listen(3001, () => {
    console.log("Server berjalan di port 3001");
});