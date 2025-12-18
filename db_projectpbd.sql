-- --------------------------------------------------------
-- Host:                         127.0.0.1
-- Server version:               8.0.30 - MySQL Community Server - GPL
-- Server OS:                    Win64
-- HeidiSQL Version:             12.1.0.6537
-- --------------------------------------------------------

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET NAMES utf8 */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;


-- Dumping database structure for projectpbd2
CREATE DATABASE IF NOT EXISTS `projectpbd2` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `projectpbd2`;

-- Dumping structure for table projectpbd2.barang
CREATE TABLE IF NOT EXISTS `barang` (
  `idbarang` int NOT NULL AUTO_INCREMENT,
  `jenis` char(1) DEFAULT NULL,
  `nama` varchar(45) DEFAULT NULL,
  `idsatuan` int DEFAULT NULL,
  `status` int DEFAULT NULL,
  `harga` int DEFAULT NULL,
  PRIMARY KEY (`idbarang`),
  KEY `fk_barang_satuan` (`idsatuan`),
  CONSTRAINT `fk_barang_satuan` FOREIGN KEY (`idsatuan`) REFERENCES `satuan` (`idsatuan`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Dumping data for table projectpbd2.barang: ~5 rows (approximately)
INSERT INTO `barang` (`idbarang`, `jenis`, `nama`, `idsatuan`, `status`, `harga`) VALUES
	(1, 'B', 'Mie Instan', 1, 1, 3000),
	(2, 'B', 'Soda', 3, 1, 5000),
	(3, 'B', 'Biskuit', 2, 1, 8000),
	(4, 'B', 'Teh Kantong', 2, 1, 15000),
	(5, 'B', 'Sikat Gigi', 1, 1, 10000);

-- Dumping structure for function projectpbd2.cek_sisa_stok
DELIMITER //
CREATE FUNCTION `cek_sisa_stok`(input_idbarang INT) RETURNS int
    DETERMINISTIC
BEGIN
    DECLARE stok_akhir INT;

    SELECT stok INTO stok_akhir
    FROM kartu_stok
    WHERE idbarang = input_idbarang
    ORDER BY idkartu_stok DESC
    LIMIT 1;

    RETURN COALESCE(stok_akhir, 0);
END//
DELIMITER ;

-- Dumping structure for table projectpbd2.detail_penerimaan
CREATE TABLE IF NOT EXISTS `detail_penerimaan` (
  `iddetail_penerimaan` int NOT NULL AUTO_INCREMENT,
  `idpenerimaan` int DEFAULT NULL,
  `barang_idbarang` int DEFAULT NULL,
  `jumlah_terima` int DEFAULT NULL,
  `harga_satuan_terima` int DEFAULT NULL,
  `sub_total_terima` int DEFAULT NULL,
  PRIMARY KEY (`iddetail_penerimaan`),
  KEY `fk_dpenerimaan_barang` (`barang_idbarang`),
  KEY `fk_dpenerimaan_penerimaan` (`idpenerimaan`),
  CONSTRAINT `fk_dpenerimaan_barang` FOREIGN KEY (`barang_idbarang`) REFERENCES `barang` (`idbarang`),
  CONSTRAINT `fk_dpenerimaan_penerimaan` FOREIGN KEY (`idpenerimaan`) REFERENCES `penerimaan` (`idpenerimaan`)
) ENGINE=InnoDB AUTO_INCREMENT=20 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Dumping data for table projectpbd2.detail_penerimaan: ~14 rows (approximately)
INSERT INTO `detail_penerimaan` (`iddetail_penerimaan`, `idpenerimaan`, `barang_idbarang`, `jumlah_terima`, `harga_satuan_terima`, `sub_total_terima`) VALUES
	(1, 1, 1, 100, 2000, 200000),
	(2, 2, 2, 50, 3500, 175000),
	(3, 3, 3, 30, 6000, 180000),
	(4, 4, 4, 30, 13500, 405000),
	(5, 5, 5, 20, 9000, 180000),
	(7, 6, 2, 10, 5000, 50000),
	(8, 7, 1, 10, 3000, 30000),
	(9, 7, 3, 10, 8000, 80000),
	(10, 8, 2, 10, 5000, 50000),
	(11, 8, 4, 10, 15000, 150000),
	(12, 8, 5, 10, 10000, 100000),
	(13, 9, 4, 30, 15000, 450000),
	(14, 9, 1, 30, 3000, 90000),
	(15, 9, 2, 29, 5000, 145000),
	(16, 9, 3, 30, 8000, 240000),
	(17, 9, 5, 28, 10000, 280000),
	(18, 10, 2, 10, 5000, 50000),
	(19, 10, 4, 15, 15000, 225000);

-- Dumping structure for table projectpbd2.detail_pengadaan
CREATE TABLE IF NOT EXISTS `detail_pengadaan` (
  `iddetail_pengadaan` int NOT NULL AUTO_INCREMENT,
  `harga_satuan` int DEFAULT NULL,
  `jumlah` int DEFAULT NULL,
  `sub_total` int DEFAULT NULL,
  `idbarang` int DEFAULT NULL,
  `idpengadaan` int DEFAULT NULL,
  PRIMARY KEY (`iddetail_pengadaan`),
  KEY `fk_dpengadaan_barang` (`idbarang`),
  KEY `fk_dpengadaan_pengadaan` (`idpengadaan`),
  CONSTRAINT `fk_dpengadaan_barang` FOREIGN KEY (`idbarang`) REFERENCES `barang` (`idbarang`),
  CONSTRAINT `fk_dpengadaan_pengadaan` FOREIGN KEY (`idpengadaan`) REFERENCES `pengadaan` (`idpengadaan`)
) ENGINE=InnoDB AUTO_INCREMENT=20 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Dumping data for table projectpbd2.detail_pengadaan: ~15 rows (approximately)
INSERT INTO `detail_pengadaan` (`iddetail_pengadaan`, `harga_satuan`, `jumlah`, `sub_total`, `idbarang`, `idpengadaan`) VALUES
	(1, 2000, 100, 200000, 1, 1),
	(2, 3500, 100, 350000, 2, 1),
	(3, 6000, 100, 600000, 3, 1),
	(4, 13500, 40, 540000, 4, 1),
	(5, 9000, 31, 310000, 5, 1),
	(6, 5000, 10, 50000, 2, 6),
	(7, 3000, 10, 30000, 1, 7),
	(8, 8000, 10, 80000, 3, 7),
	(9, 3000, 10, 30000, 1, 8),
	(10, 5000, 10, 50000, 2, 9),
	(11, 15000, 10, 150000, 4, 9),
	(12, 10000, 10, 100000, 5, 9),
	(13, 15000, 30, 450000, 4, 10),
	(14, 3000, 30, 90000, 1, 10),
	(15, 5000, 30, 150000, 2, 10),
	(16, 8000, 30, 240000, 3, 10),
	(17, 10000, 30, 300000, 5, 10),
	(18, 5000, 10, 50000, 2, 11),
	(19, 15000, 15, 225000, 4, 11);

-- Dumping structure for table projectpbd2.detail_penjualan
CREATE TABLE IF NOT EXISTS `detail_penjualan` (
  `iddetail_penjualan` int NOT NULL AUTO_INCREMENT,
  `harga_satuan` int DEFAULT NULL,
  `jumlah` int DEFAULT NULL,
  `subtotal` int DEFAULT NULL,
  `penjualan_idpenjualan` int DEFAULT NULL,
  `idbarang` int DEFAULT NULL,
  PRIMARY KEY (`iddetail_penjualan`),
  KEY `fk_dpenjualan_barang` (`idbarang`),
  KEY `fk_dpenjualan_penjualan` (`penjualan_idpenjualan`),
  CONSTRAINT `fk_dpenjualan_barang` FOREIGN KEY (`idbarang`) REFERENCES `barang` (`idbarang`),
  CONSTRAINT `fk_dpenjualan_penjualan` FOREIGN KEY (`penjualan_idpenjualan`) REFERENCES `penjualan` (`idpenjualan`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Dumping data for table projectpbd2.detail_penjualan: ~14 rows (approximately)
INSERT INTO `detail_penjualan` (`iddetail_penjualan`, `harga_satuan`, `jumlah`, `subtotal`, `penjualan_idpenjualan`, `idbarang`) VALUES
	(1, 2800, 60, 90000, 1, 1),
	(2, 4900, 30, 75000, 1, 2),
	(3, 8400, 20, 80000, 1, 3),
	(4, 18900, 20, 150000, 1, 4),
	(5, 12600, 18, 90000, 1, 5),
	(6, 3000, 15, 45000, 6, 1),
	(7, 3000, 15, 45000, 7, 1),
	(8, 5000, 27, 135000, 7, 2),
	(9, 8000, 10, 80000, 8, 3),
	(10, 15000, 12, 180000, 8, 4),
	(11, 3000, 23, 69000, 9, 1),
	(12, 10000, 3, 30000, 10, 5),
	(13, 8000, 4, 32000, 11, 3),
	(14, 3000, 11, 33000, 12, 1),
	(15, 5000, 5, 25000, 13, 2),
	(16, 8000, 5, 40000, 13, 3);

-- Dumping structure for table projectpbd2.detail_retur
CREATE TABLE IF NOT EXISTS `detail_retur` (
  `iddetail_retur` int NOT NULL AUTO_INCREMENT,
  `jumlah` int DEFAULT NULL,
  `alasan` varchar(200) DEFAULT NULL,
  `idretur` int DEFAULT NULL,
  `iddetail_penerimaan` int DEFAULT NULL,
  PRIMARY KEY (`iddetail_retur`),
  KEY `fk_dretur_dpenerimaan` (`iddetail_penerimaan`),
  KEY `fk_dretur_retur` (`idretur`),
  CONSTRAINT `fk_dretur_dpenerimaan` FOREIGN KEY (`iddetail_penerimaan`) REFERENCES `detail_penerimaan` (`iddetail_penerimaan`),
  CONSTRAINT `fk_dretur_retur` FOREIGN KEY (`idretur`) REFERENCES `retur` (`idretur`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Dumping data for table projectpbd2.detail_retur: ~0 rows (approximately)

-- Dumping structure for table projectpbd2.kartu_stok
CREATE TABLE IF NOT EXISTS `kartu_stok` (
  `idkartu_stok` int NOT NULL AUTO_INCREMENT,
  `jenis_transaksi` char(1) DEFAULT NULL,
  `masuk` int DEFAULT NULL,
  `keluar` int DEFAULT NULL,
  `stok` int DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `idsatuan` int DEFAULT NULL,
  `idbarang` int DEFAULT NULL,
  PRIMARY KEY (`idkartu_stok`),
  KEY `fk_ks_barang` (`idbarang`),
  KEY `fk_stok_satuan` (`idsatuan`),
  CONSTRAINT `fk_ks_barang` FOREIGN KEY (`idbarang`) REFERENCES `barang` (`idbarang`),
  CONSTRAINT `fk_stok_satuan` FOREIGN KEY (`idsatuan`) REFERENCES `satuan` (`idsatuan`)
) ENGINE=InnoDB AUTO_INCREMENT=30 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Dumping data for table projectpbd2.kartu_stok: ~29 rows (approximately)
INSERT INTO `kartu_stok` (`idkartu_stok`, `jenis_transaksi`, `masuk`, `keluar`, `stok`, `created_at`, `idsatuan`, `idbarang`) VALUES
	(1, 'M', 100, 0, 100, '2025-11-13 03:05:06', 1, 1),
	(2, 'M', 50, 0, 50, '2025-11-13 03:05:06', 3, 2),
	(3, 'M', 30, 0, 30, '2025-11-13 03:05:06', 2, 3),
	(4, 'M', 30, 0, 30, '2025-11-13 03:05:06', 2, 4),
	(5, 'M', 20, 0, 20, '2025-11-13 03:05:06', 1, 5),
	(6, 'M', 10, 0, 60, '2025-11-27 01:56:55', 3, 2),
	(7, 'M', 10, 0, 110, '2025-11-27 03:14:03', 1, 1),
	(8, 'M', 10, 0, 40, '2025-11-27 03:14:03', 2, 3),
	(9, 'M', 10, 0, 70, '2025-12-03 13:05:14', 3, 2),
	(10, 'M', 10, 0, 40, '2025-12-03 13:05:14', 2, 4),
	(11, 'M', 10, 0, 30, '2025-12-03 13:05:14', 1, 5),
	(12, 'K', 0, 15, 95, '2025-12-03 14:27:45', 1, 1),
	(13, 'K', 0, 15, 80, '2025-12-10 12:11:17', 1, 1),
	(14, 'K', 0, 27, 43, '2025-12-10 12:11:17', 3, 2),
	(15, 'K', 0, 10, 30, '2025-12-10 13:02:25', 2, 3),
	(16, 'K', 0, 12, 28, '2025-12-10 13:02:25', 2, 4),
	(17, 'K', 0, 23, 57, '2025-12-10 13:07:54', 1, 1),
	(18, 'K', 0, 3, 27, '2025-12-10 13:08:46', 1, 5),
	(19, 'K', 0, 4, 26, '2025-12-10 13:09:30', 2, 3),
	(20, 'K', 0, 11, 46, '2025-12-10 13:09:48', 1, 1),
	(21, 'M', 30, 0, 58, '2025-12-10 13:57:42', 2, 4),
	(22, 'M', 30, 0, 76, '2025-12-10 13:57:42', 1, 1),
	(23, 'M', 29, 0, 72, '2025-12-10 13:57:42', 3, 2),
	(24, 'M', 30, 0, 56, '2025-12-10 13:57:42', 2, 3),
	(25, 'M', 28, 0, 55, '2025-12-10 13:57:42', 1, 5),
	(26, 'M', 10, 0, 82, '2025-12-16 10:36:55', 3, 2),
	(27, 'M', 15, 0, 73, '2025-12-16 10:36:55', 2, 4),
	(28, 'K', 0, 5, 77, '2025-12-16 10:37:16', 3, 2),
	(29, 'K', 0, 5, 51, '2025-12-16 10:37:16', 2, 3);

-- Dumping structure for table projectpbd2.margin_penjualan
CREATE TABLE IF NOT EXISTS `margin_penjualan` (
  `idmargin_penjualan` int NOT NULL AUTO_INCREMENT,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `persen` double DEFAULT NULL,
  `status` int DEFAULT NULL,
  `iduser` int DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`idmargin_penjualan`),
  KEY `fk_margin_penjualan_user` (`iduser`),
  CONSTRAINT `fk_margin_penjualan_user` FOREIGN KEY (`iduser`) REFERENCES `user` (`iduser`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Dumping data for table projectpbd2.margin_penjualan: ~5 rows (approximately)
INSERT INTO `margin_penjualan` (`idmargin_penjualan`, `created_at`, `persen`, `status`, `iduser`, `updated_at`) VALUES
	(1, '2025-11-13 02:39:15', 40, 1, 1, '2025-11-13 02:39:15'),
	(2, '2025-11-13 02:39:15', 11, 0, 1, '2025-11-13 02:39:15'),
	(3, '2025-11-13 02:39:15', 12, 0, 1, '2025-11-13 02:39:15'),
	(4, '2025-11-13 02:39:15', 15, 0, 1, '2025-11-13 02:39:15'),
	(5, '2025-11-13 02:39:15', 13, 0, 2, '2025-11-13 02:39:15');

-- Dumping structure for table projectpbd2.penerimaan
CREATE TABLE IF NOT EXISTS `penerimaan` (
  `idpenerimaan` int NOT NULL AUTO_INCREMENT,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `status` char(1) DEFAULT NULL,
  `idpengadaan` int DEFAULT NULL,
  `iduser` int DEFAULT NULL,
  PRIMARY KEY (`idpenerimaan`),
  KEY `fk_penerimaan_pengadaan` (`idpengadaan`),
  KEY `fk_penerimaan_user` (`iduser`),
  CONSTRAINT `fk_penerimaan_pengadaan` FOREIGN KEY (`idpengadaan`) REFERENCES `pengadaan` (`idpengadaan`),
  CONSTRAINT `fk_penerimaan_user` FOREIGN KEY (`iduser`) REFERENCES `user` (`iduser`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Dumping data for table projectpbd2.penerimaan: ~5 rows (approximately)
INSERT INTO `penerimaan` (`idpenerimaan`, `created_at`, `status`, `idpengadaan`, `iduser`) VALUES
	(1, '2025-11-13 02:56:49', 'A', 1, 5),
	(2, '2025-11-13 02:56:49', 'A', 2, 5),
	(3, '2025-11-13 02:56:49', 'A', 3, 5),
	(4, '2025-11-13 02:56:49', 'A', 4, 5),
	(5, '2025-11-13 02:56:49', 'A', 5, 5),
	(6, '2025-11-27 01:56:55', 'A', 6, 1),
	(7, '2025-11-27 03:14:03', 'A', 7, 1),
	(8, '2025-12-03 13:05:14', 'A', 9, 1),
	(9, '2025-12-10 13:57:42', 'A', 10, 1),
	(10, '2025-12-16 10:36:55', 'A', 11, 1);

-- Dumping structure for table projectpbd2.pengadaan
CREATE TABLE IF NOT EXISTS `pengadaan` (
  `idpengadaan` int NOT NULL AUTO_INCREMENT,
  `timestamp` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `user_iduser` int DEFAULT NULL,
  `status` char(1) DEFAULT NULL,
  `vendor_idvendor` int DEFAULT NULL,
  `subtotal_nilai` int DEFAULT NULL,
  `ppn` int DEFAULT NULL,
  `total_nilai` int DEFAULT NULL,
  PRIMARY KEY (`idpengadaan`),
  KEY `fk_pengadaan_user` (`user_iduser`),
  KEY `fk_pengadaan_vendor` (`vendor_idvendor`),
  CONSTRAINT `fk_pengadaan_user` FOREIGN KEY (`user_iduser`) REFERENCES `user` (`iduser`),
  CONSTRAINT `fk_pengadaan_vendor` FOREIGN KEY (`vendor_idvendor`) REFERENCES `vendor` (`idvendor`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Dumping data for table projectpbd2.pengadaan: ~8 rows (approximately)
INSERT INTO `pengadaan` (`idpengadaan`, `timestamp`, `user_iduser`, `status`, `vendor_idvendor`, `subtotal_nilai`, `ppn`, `total_nilai`) VALUES
	(1, '2025-11-13 02:50:31', 5, 'A', 1, 2000000, 10, 2200000),
	(2, '2025-11-13 02:50:31', 5, 'A', 1, 3000000, 10, 3300000),
	(3, '2025-11-13 02:50:31', 5, 'A', 1, 1500000, 10, 1650000),
	(4, '2025-11-13 02:50:31', 5, 'A', 1, 2500000, 10, 2750000),
	(5, '2025-11-13 02:50:31', 5, 'A', 1, 1000000, 10, 1100000),
	(6, '2025-11-27 01:53:04', 1, 'A', 1, 50000, 11, 55500),
	(7, '2025-11-27 02:34:48', 1, 'A', 2, 110000, 11, 122100),
	(8, '2025-11-27 02:36:47', 1, 'A', 1, 30000, 11, 33300),
	(9, '2025-12-03 13:04:49', 1, 'A', 1, 300000, 11, 333000),
	(10, '2025-12-10 13:56:41', 1, 'A', 2, 1230000, 11, 1365300),
	(11, '2025-12-16 10:36:33', 1, 'A', 2, 275000, 11, 305250);

-- Dumping structure for table projectpbd2.penjualan
CREATE TABLE IF NOT EXISTS `penjualan` (
  `idpenjualan` int NOT NULL AUTO_INCREMENT,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `subtotal_nilai` int DEFAULT NULL,
  `ppn` int DEFAULT NULL,
  `total_nilai` int DEFAULT NULL,
  `iduser` int DEFAULT NULL,
  `idmargin_penjualan` int DEFAULT NULL,
  PRIMARY KEY (`idpenjualan`),
  KEY `fk_penjualan_user` (`iduser`),
  KEY `fk_penjualan_mp` (`idmargin_penjualan`),
  CONSTRAINT `fk_penjualan_mp` FOREIGN KEY (`idmargin_penjualan`) REFERENCES `margin_penjualan` (`idmargin_penjualan`),
  CONSTRAINT `fk_penjualan_user` FOREIGN KEY (`iduser`) REFERENCES `user` (`iduser`)
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Dumping data for table projectpbd2.penjualan: ~11 rows (approximately)
INSERT INTO `penjualan` (`idpenjualan`, `created_at`, `subtotal_nilai`, `ppn`, `total_nilai`, `iduser`, `idmargin_penjualan`) VALUES
	(1, '2025-11-13 02:55:41', 861000, 10, 774900, 5, 1),
	(2, '2025-11-13 02:55:41', 1500000, 10, 1350000, 5, 2),
	(3, '2025-11-13 02:55:41', 500000, 10, 450000, 5, 3),
	(4, '2025-11-13 02:55:41', 750000, 10, 675000, 5, 4),
	(5, '2025-11-13 02:55:41', 800000, 10, 720000, 5, 5),
	(6, '2025-12-03 14:27:45', 45000, 10, 49500, 1, 1),
	(7, '2025-12-10 12:11:17', 180000, 10, 198000, 1, 1),
	(8, '2025-12-10 13:02:25', 260000, 10, 286000, 1, 1),
	(9, '2025-12-10 13:07:54', 69000, 10, 75900, 1, 1),
	(10, '2025-12-10 13:08:46', 30000, 10, 33000, 1, 1),
	(11, '2025-12-10 13:09:30', 32000, 10, 35200, 1, 1),
	(12, '2025-12-10 13:09:48', 33000, 10, 36300, 1, 1),
	(13, '2025-12-16 10:37:16', 65000, 10, 71500, 1, 1);

-- Dumping structure for table projectpbd2.retur
CREATE TABLE IF NOT EXISTS `retur` (
  `idretur` int NOT NULL AUTO_INCREMENT,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `idpenerimaan` int DEFAULT NULL,
  `iduser` int DEFAULT NULL,
  PRIMARY KEY (`idretur`),
  KEY `fk_retur_user` (`iduser`),
  KEY `fk_retur_penerimaan` (`idpenerimaan`),
  CONSTRAINT `fk_retur_penerimaan` FOREIGN KEY (`idpenerimaan`) REFERENCES `penerimaan` (`idpenerimaan`),
  CONSTRAINT `fk_retur_user` FOREIGN KEY (`iduser`) REFERENCES `user` (`iduser`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Dumping data for table projectpbd2.retur: ~0 rows (approximately)

-- Dumping structure for table projectpbd2.role
CREATE TABLE IF NOT EXISTS `role` (
  `idrole` int NOT NULL AUTO_INCREMENT,
  `nama_role` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`idrole`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Dumping data for table projectpbd2.role: ~5 rows (approximately)
INSERT INTO `role` (`idrole`, `nama_role`) VALUES
	(1, 'Superadmin'),
	(2, 'Admin'),
	(3, 'Staff'),
	(4, 'Kasir'),
	(5, 'Manager');

-- Dumping structure for table projectpbd2.satuan
CREATE TABLE IF NOT EXISTS `satuan` (
  `idsatuan` int NOT NULL AUTO_INCREMENT,
  `nama_satuan` varchar(45) DEFAULT NULL,
  `STATUS` int DEFAULT NULL,
  PRIMARY KEY (`idsatuan`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Dumping data for table projectpbd2.satuan: ~5 rows (approximately)
INSERT INTO `satuan` (`idsatuan`, `nama_satuan`, `STATUS`) VALUES
	(1, 'pcs', 1),
	(2, 'pax', 1),
	(3, 'liter', 1),
	(4, 'kg', 1),
	(5, 'box', 1);

-- Dumping structure for table projectpbd2.user
CREATE TABLE IF NOT EXISTS `user` (
  `iduser` int NOT NULL AUTO_INCREMENT,
  `username` varchar(45) DEFAULT NULL,
  `password` varchar(100) DEFAULT NULL,
  `idrole` int DEFAULT NULL,
  PRIMARY KEY (`iduser`),
  KEY `fk_user_role` (`idrole`),
  CONSTRAINT `fk_user_role` FOREIGN KEY (`idrole`) REFERENCES `role` (`idrole`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Dumping data for table projectpbd2.user: ~5 rows (approximately)
INSERT INTO `user` (`iduser`, `username`, `password`, `idrole`) VALUES
	(1, 'asdmarv', 'asdf', 1),
	(2, 'jmtvic', 'qwer', 2),
	(3, 'wins', 'jkl;', 3),
	(4, 'betfor', 'port', 4),
	(5, 'cliverdi', 'land', 5);

-- Dumping structure for table projectpbd2.vendor
CREATE TABLE IF NOT EXISTS `vendor` (
  `idvendor` int NOT NULL AUTO_INCREMENT,
  `nama_vendor` varchar(100) DEFAULT NULL,
  `badan_hukum` char(1) DEFAULT NULL,
  `STATUS` char(1) DEFAULT NULL,
  PRIMARY KEY (`idvendor`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Dumping data for table projectpbd2.vendor: ~5 rows (approximately)
INSERT INTO `vendor` (`idvendor`, `nama_vendor`, `badan_hukum`, `STATUS`) VALUES
	(1, 'PT AAA', 'T', 'A'),
	(2, 'PT BBB', 'D', 'A'),
	(3, 'PT CCC', 'T', 'A'),
	(4, 'PT DDD', 'D', 'T'),
	(5, 'PT EEE', 'D', 'A');

-- Dumping structure for view projectpbd2.viewbarang
-- Creating temporary table to overcome VIEW dependency errors
CREATE TABLE `viewbarang` (
	`idbarang` INT(10) NOT NULL,
	`nama_barang` VARCHAR(45) NULL COLLATE 'utf8mb4_0900_ai_ci',
	`harga` INT(10) NULL,
	`nama_satuan` VARCHAR(45) NULL COLLATE 'utf8mb4_0900_ai_ci',
	`status` INT(10) NULL
) ENGINE=MyISAM;

-- Dumping structure for view projectpbd2.viewkartustok
-- Creating temporary table to overcome VIEW dependency errors
CREATE TABLE `viewkartustok` (
	`idkartu_stok` INT(10) NOT NULL,
	`jenis_transaksi` CHAR(1) NULL COLLATE 'utf8mb4_0900_ai_ci',
	`masuk` INT(10) NULL,
	`keluar` INT(10) NULL,
	`stok` INT(10) NULL,
	`created_at` TIMESTAMP NULL,
	`idsatuan` INT(10) NULL,
	`idbarang` INT(10) NULL
) ENGINE=MyISAM;

-- Dumping structure for view projectpbd2.viewmargin
-- Creating temporary table to overcome VIEW dependency errors
CREATE TABLE `viewmargin` (
	`idmargin_penjualan` INT(10) NOT NULL,
	`created_at` TIMESTAMP NULL,
	`persen` DOUBLE NULL,
	`status` INT(10) NULL,
	`iduser` INT(10) NULL,
	`updated_at` TIMESTAMP NULL
) ENGINE=MyISAM;

-- Dumping structure for view projectpbd2.viewpenerimaan
-- Creating temporary table to overcome VIEW dependency errors
CREATE TABLE `viewpenerimaan` (
	`idpenerimaan` INT(10) NOT NULL,
	`created_at` TIMESTAMP NULL,
	`status` CHAR(1) NULL COLLATE 'utf8mb4_0900_ai_ci',
	`idpengadaan` INT(10) NULL,
	`iduser` INT(10) NULL
) ENGINE=MyISAM;

-- Dumping structure for view projectpbd2.viewpengadaan
-- Creating temporary table to overcome VIEW dependency errors
CREATE TABLE `viewpengadaan` (
	`idpengadaan` INT(10) NOT NULL,
	`timestamp` TIMESTAMP NULL,
	`user_iduser` INT(10) NULL,
	`status` CHAR(1) NULL COLLATE 'utf8mb4_0900_ai_ci',
	`vendor_idvendor` INT(10) NULL,
	`subtotal_nilai` INT(10) NULL,
	`ppn` INT(10) NULL,
	`total_nilai` INT(10) NULL
) ENGINE=MyISAM;

-- Dumping structure for view projectpbd2.viewpenjualan
-- Creating temporary table to overcome VIEW dependency errors
CREATE TABLE `viewpenjualan` (
	`idpenjualan` INT(10) NOT NULL,
	`created_at` TIMESTAMP NULL,
	`subtotal_nilai` INT(10) NULL,
	`ppn` INT(10) NULL,
	`total_nilai` INT(10) NULL,
	`iduser` INT(10) NULL,
	`idmargin_penjualan` INT(10) NULL
) ENGINE=MyISAM;

-- Dumping structure for view projectpbd2.viewrole
-- Creating temporary table to overcome VIEW dependency errors
CREATE TABLE `viewrole` (
	`idrole` INT(10) NOT NULL,
	`nama_role` VARCHAR(100) NULL COLLATE 'utf8mb4_0900_ai_ci'
) ENGINE=MyISAM;

-- Dumping structure for view projectpbd2.viewsatuan
-- Creating temporary table to overcome VIEW dependency errors
CREATE TABLE `viewsatuan` (
	`idsatuan` INT(10) NOT NULL,
	`nama_satuan` VARCHAR(45) NULL COLLATE 'utf8mb4_0900_ai_ci',
	`STATUS` INT(10) NULL
) ENGINE=MyISAM;

-- Dumping structure for view projectpbd2.viewvendor
-- Creating temporary table to overcome VIEW dependency errors
CREATE TABLE `viewvendor` (
	`idvendor` INT(10) NOT NULL,
	`nama_vendor` VARCHAR(100) NULL COLLATE 'utf8mb4_0900_ai_ci',
	`badan_hukum` CHAR(1) NULL COLLATE 'utf8mb4_0900_ai_ci',
	`STATUS` CHAR(1) NULL COLLATE 'utf8mb4_0900_ai_ci'
) ENGINE=MyISAM;

-- Dumping structure for trigger projectpbd2.stokcheck
SET @OLDTMP_SQL_MODE=@@SQL_MODE, SQL_MODE='ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION';
DELIMITER //
CREATE TRIGGER `stokcheck` BEFORE INSERT ON `detail_penjualan` FOR EACH ROW BEGIN
DECLARE curstok INT;
DECLARE errormessage VARCHAR(200);

SELECT stok INTO curstok
FROM kartu_stok
WHERE idbarang = NEW.idbarang
ORDER BY created_at DESC, idkartu_stok DESC
LIMIT 1;

if curstok IS NULL then
SET curstok = 0;
END if;

if curstok < NEW.jumlah then
SET errormessage = CONCAT('Stok tidak cukup untuk barang dengan ID ', NEW.idbarang, '. Sisa stok: ', curstok, ', Diminta: ', NEW.jumlah);

SIGNAL SQLSTATE '45000'
SET MESSAGE_TEXT = errormessage;
END if;
END//
DELIMITER ;
SET SQL_MODE=@OLDTMP_SQL_MODE;

-- Dumping structure for trigger projectpbd2.updatestokkeluar
SET @OLDTMP_SQL_MODE=@@SQL_MODE, SQL_MODE='ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION';
DELIMITER //
CREATE TRIGGER `updatestokkeluar` AFTER INSERT ON `detail_penjualan` FOR EACH ROW BEGIN
DECLARE stokbefore INT;
DECLARE stokafter INT;
DECLARE idsatuanbaru INT ;

SELECT stok into stokbefore FROM kartu_stok
WHERE idbarang = NEW.idbarang
ORDER BY created_at DESC, idkartu_stok DESC
LIMIT 1;

SET stokafter = stokbefore - NEW.jumlah;

SELECT idsatuan INTO idsatuanbaru
FROM barang
WHERE idbarang = NEW.idbarang;

INSERT INTO kartu_stok(jenis_transaksi, masuk, keluar, stok, created_at, idsatuan, idbarang)
VALUES
('K', 0, NEW.jumlah, stokafter, NOW(), idsatuanbaru, NEW.idbarang);
END//
DELIMITER ;
SET SQL_MODE=@OLDTMP_SQL_MODE;

-- Dumping structure for trigger projectpbd2.updatestokmasuk
SET @OLDTMP_SQL_MODE=@@SQL_MODE, SQL_MODE='ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION';
DELIMITER //
CREATE TRIGGER `updatestokmasuk` AFTER INSERT ON `detail_penerimaan` FOR EACH ROW BEGIN
DECLARE stokbefore INT;
DECLARE stokafter INT;
DECLARE idsatuanbaru INT;

SELECT stok into stokbefore FROM kartu_stok
WHERE idbarang = NEW.barang_idbarang
ORDER BY created_at DESC, idkartu_stok DESC
LIMIT 1;

if stokbefore IS NULL then
SET stokbefore = 0;
END if;

SET stokafter = stokbefore + NEW.jumlah_terima;

SELECT idsatuan INTO idsatuanbaru
FROM barang
WHERE idbarang = NEW.barang_idbarang;

INSERT INTO kartu_stok(jenis_transaksi, masuk, keluar, stok, created_at, idsatuan, idbarang)
VALUES
('M', NEW.jumlah_terima, 0, stokafter, NOW(), idsatuanbaru, NEW.barang_idbarang);
END//
DELIMITER ;
SET SQL_MODE=@OLDTMP_SQL_MODE;

-- Dumping structure for view projectpbd2.viewbarang
-- Removing temporary table and create final VIEW structure
DROP TABLE IF EXISTS `viewbarang`;
CREATE ALGORITHM=UNDEFINED SQL SECURITY DEFINER VIEW `viewbarang` AS select `b`.`idbarang` AS `idbarang`,`b`.`nama` AS `nama_barang`,`b`.`harga` AS `harga`,`s`.`nama_satuan` AS `nama_satuan`,`b`.`status` AS `status` from (`barang` `b` join `satuan` `s` on((`b`.`idsatuan` = `s`.`idsatuan`))) where (`b`.`status` = 1);

-- Dumping structure for view projectpbd2.viewkartustok
-- Removing temporary table and create final VIEW structure
DROP TABLE IF EXISTS `viewkartustok`;
CREATE ALGORITHM=UNDEFINED SQL SECURITY DEFINER VIEW `viewkartustok` AS select `kartu_stok`.`idkartu_stok` AS `idkartu_stok`,`kartu_stok`.`jenis_transaksi` AS `jenis_transaksi`,`kartu_stok`.`masuk` AS `masuk`,`kartu_stok`.`keluar` AS `keluar`,`kartu_stok`.`stok` AS `stok`,`kartu_stok`.`created_at` AS `created_at`,`kartu_stok`.`idsatuan` AS `idsatuan`,`kartu_stok`.`idbarang` AS `idbarang` from `kartu_stok` order by `kartu_stok`.`idkartu_stok` desc;

-- Dumping structure for view projectpbd2.viewmargin
-- Removing temporary table and create final VIEW structure
DROP TABLE IF EXISTS `viewmargin`;
CREATE ALGORITHM=UNDEFINED SQL SECURITY DEFINER VIEW `viewmargin` AS select `margin_penjualan`.`idmargin_penjualan` AS `idmargin_penjualan`,`margin_penjualan`.`created_at` AS `created_at`,`margin_penjualan`.`persen` AS `persen`,`margin_penjualan`.`status` AS `status`,`margin_penjualan`.`iduser` AS `iduser`,`margin_penjualan`.`updated_at` AS `updated_at` from `margin_penjualan`;

-- Dumping structure for view projectpbd2.viewpenerimaan
-- Removing temporary table and create final VIEW structure
DROP TABLE IF EXISTS `viewpenerimaan`;
CREATE ALGORITHM=UNDEFINED SQL SECURITY DEFINER VIEW `viewpenerimaan` AS select `penerimaan`.`idpenerimaan` AS `idpenerimaan`,`penerimaan`.`created_at` AS `created_at`,`penerimaan`.`status` AS `status`,`penerimaan`.`idpengadaan` AS `idpengadaan`,`penerimaan`.`iduser` AS `iduser` from `penerimaan`;

-- Dumping structure for view projectpbd2.viewpengadaan
-- Removing temporary table and create final VIEW structure
DROP TABLE IF EXISTS `viewpengadaan`;
CREATE ALGORITHM=UNDEFINED SQL SECURITY DEFINER VIEW `viewpengadaan` AS select `pengadaan`.`idpengadaan` AS `idpengadaan`,`pengadaan`.`timestamp` AS `timestamp`,`pengadaan`.`user_iduser` AS `user_iduser`,`pengadaan`.`status` AS `status`,`pengadaan`.`vendor_idvendor` AS `vendor_idvendor`,`pengadaan`.`subtotal_nilai` AS `subtotal_nilai`,`pengadaan`.`ppn` AS `ppn`,`pengadaan`.`total_nilai` AS `total_nilai` from `pengadaan`;

-- Dumping structure for view projectpbd2.viewpenjualan
-- Removing temporary table and create final VIEW structure
DROP TABLE IF EXISTS `viewpenjualan`;
CREATE ALGORITHM=UNDEFINED SQL SECURITY DEFINER VIEW `viewpenjualan` AS select `penjualan`.`idpenjualan` AS `idpenjualan`,`penjualan`.`created_at` AS `created_at`,`penjualan`.`subtotal_nilai` AS `subtotal_nilai`,`penjualan`.`ppn` AS `ppn`,`penjualan`.`total_nilai` AS `total_nilai`,`penjualan`.`iduser` AS `iduser`,`penjualan`.`idmargin_penjualan` AS `idmargin_penjualan` from `penjualan`;

-- Dumping structure for view projectpbd2.viewrole
-- Removing temporary table and create final VIEW structure
DROP TABLE IF EXISTS `viewrole`;
CREATE ALGORITHM=UNDEFINED SQL SECURITY DEFINER VIEW `viewrole` AS select `role`.`idrole` AS `idrole`,`role`.`nama_role` AS `nama_role` from `role`;

-- Dumping structure for view projectpbd2.viewsatuan
-- Removing temporary table and create final VIEW structure
DROP TABLE IF EXISTS `viewsatuan`;
CREATE ALGORITHM=UNDEFINED SQL SECURITY DEFINER VIEW `viewsatuan` AS select `satuan`.`idsatuan` AS `idsatuan`,`satuan`.`nama_satuan` AS `nama_satuan`,`satuan`.`STATUS` AS `STATUS` from `satuan`;

-- Dumping structure for view projectpbd2.viewvendor
-- Removing temporary table and create final VIEW structure
DROP TABLE IF EXISTS `viewvendor`;
CREATE ALGORITHM=UNDEFINED SQL SECURITY DEFINER VIEW `viewvendor` AS select `vendor`.`idvendor` AS `idvendor`,`vendor`.`nama_vendor` AS `nama_vendor`,`vendor`.`badan_hukum` AS `badan_hukum`,`vendor`.`STATUS` AS `STATUS` from `vendor`;

/*!40103 SET TIME_ZONE=IFNULL(@OLD_TIME_ZONE, 'system') */;
/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;
