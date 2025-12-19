

import express from 'express';
import { upload } from '../config/cloudinary.js';

const router = express.Router();

// Route: POST /api/upload
// Middleware 'upload.single("file")' grabs the file from the form-data
router.post('/', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ status: 'error', message: 'No file uploaded' });
  }

  // Cloudinary automatically puts the URL in req.file.path
  res.status(200).json({
    status: 'success',
    url: req.file.path // <--- THIS IS YOUR GENERAL URL!
  });
});

export default router;