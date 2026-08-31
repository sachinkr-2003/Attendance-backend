const multer = require('multer');
const path = require('path');

// Configure local storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    // Depending on what is uploaded, save it to uploads folder
    cb(null, path.join(__dirname, '../uploads/'));
  },
  filename: function (req, file, cb) {
    // Unique name to prevent overriding
    cb(null, Date.now() + "-" + file.originalname);
  }
});

// File filter (Optional, allow images & pdfs)
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/') || file.mimetype === 'application/pdf') {
    cb(null, true);
  } else {
    cb(new Error('Unsupported file format'), false);
  }
};

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: fileFilter 
});

module.exports = upload;
