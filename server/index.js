const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs'); // Pastikan ini ada untuk membaca folder

const app = express();
app.use(cors());
app.use(express.json());

// 1. Setting lokasi penyimpanan file
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage: storage });

// 2. Membuat folder 'uploads' otomatis jika belum ada
if (!fs.existsSync('./uploads')) {
  fs.mkdirSync('./uploads');
  console.log("Folder 'uploads' baru saja dibuat secara otomatis.");
}

// 3. API untuk Upload File
app.post('/upload', upload.single('sound'), (req, res) => {
  if (!req.file) {
    return res.status(400).send({ message: 'Gagal upload, file tidak ditemukan.' });
  }
  console.log("Ada file masuk:", req.file.filename); // LOG SERVER
  res.send({ message: 'Sound berhasil diupload!', file: req.file });
});

// 4. API untuk Mengambil Daftar Sound (Ditaruh di Sini)
app.get('/sounds', (req, res) => {
  const directoryPath = path.join(__dirname, 'uploads');
  
  console.log("--- LOG: Server sedang mengecek daftar sound ---");
  console.log("Lokasi folder yang dicek:", directoryPath);

  fs.readdir(directoryPath, (err, files) => {
    if (err) {
      console.log("Gagal membaca folder:", err);
      return res.status(500).send({ message: "Gagal mengambil daftar sound" });
    }
    
    console.log("File yang ditemukan server:", files); // LOG SERVER
    res.send(files);
  });
});

// 5. Membuat folder uploads bisa diakses oleh browser
app.use('/files', express.static(path.join(__dirname, 'uploads')));

app.listen(5000, () => {
  console.log('-----------------------------------------');
  console.log('Server MLiblary standby di port 5000');
  console.log('-----------------------------------------');
});