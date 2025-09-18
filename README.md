# Project Catatan Sederhana dengan NestJS

Project ini adalah aplikasi **CRUD sederhana** menggunakan **NestJS** dengan metode:

- `GET` → membaca data
- `POST` → menambahkan data
- `PATCH` → mengubah data
- `DELETE` → menghapus data

---

## 1. Persiapan Database

Buat database MySQL dengan tabel `catatan` seperti berikut:

```sql
CREATE TABLE catatan (
  id INT NOT NULL AUTO_INCREMENT,
  judul VARCHAR(255) DEFAULT NULL,
  isi TEXT DEFAULT NULL,
  PRIMARY KEY (id)
);
```

---

## 2. Instalasi Project

Masuk ke folder project, lalu jalankan:

```bash
npm install
```

---

## 3. Konfigurasi `.env`

Buat file `.env` di root project dengan isi:

```
DB_HOST=host_kamu
DB_USER=user_kamu
DB_PASS=password_mysql_kamu
DB_DATABASE=nama_database_kamu
```

---

## 4. Menjalankan Server

Jalankan aplikasi dengan:

```bash
npm run start:dev
```

---

## 5. Endpoint API

- **GET** semua catatan

  ```
  GET http://localhost:3000/catatan
  ```

- **POST** tambah catatan

  ```
  POST http://localhost:3000/catatan
  Body (JSON):
  {
    "judul": "contoh judul",
    "isi": "isi catatan"
  }
  ```

- **PATCH** update catatan

  ```
  PATCH http://localhost:3000/catatan/:id
  Body (JSON):
  {
    "judul": "judul update",
    "isi": "isi update"
  }
  ```

- **DELETE** hapus catatan

  ```
  DELETE http://localhost:3000/catatan/:id
  ```

---

## 6. Catatan

- Pastikan MySQL sudah berjalan.
- Jalankan project dengan Node.js versi 18 ke atas agar kompatibel.

---

🚀 Selamat mencoba!
