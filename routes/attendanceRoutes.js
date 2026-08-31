const express = require('express');
const router = express.Router();
const { punchIn, punchOut, myAttendance } = require('../controllers/attendanceController');
const auth = require('../middlewares/authMiddleware');

router.post('/punch-in', auth, punchIn);
router.post('/punch-out', auth, punchOut);
router.get('/me', auth, myAttendance);

module.exports = router;