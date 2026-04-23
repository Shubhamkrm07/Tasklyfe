const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs'); // 


const uploadDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
  console.log("📁 'uploads' directory created automatically!");
}


const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    
    
    const safeOriginalName = file.originalname.replace(/\s+/g, '-');
    cb(null, Date.now() + '-' + safeOriginalName);
  }
});

const upload = multer({ storage: storage });


router.post('/', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }

  const fileUrl = `http://localhost:5000/uploads/${req.file.filename}`;
  const fileType = req.file.mimetype.startsWith('image/') ? 'image' : 'document';

  res.status(200).json({
    message: 'File uploaded successfully',
    fileUrl: fileUrl,
    fileName: req.file.originalname,
    fileType: fileType
  });
});

module.exports = router;