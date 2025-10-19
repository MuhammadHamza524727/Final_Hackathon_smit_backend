const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");

// POST /api/reports/upload
router.post('/api/reports/upload', upload.single('file'), (req, res) => {
  // handle upload
  res.json({ success: true });
});

module.exports = router;
