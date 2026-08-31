const express = require('express');
const router = express.Router();
const { applyLeave, myLeaves, adminGetAllLeaves } = require('../controllers/leaveController');
const auth = require('../middlewares/authMiddleware');

router.post('/apply', auth, applyLeave);
router.get('/me', auth, myLeaves);
router.get('/admin', auth, adminGetAllLeaves); // Should technically check admin role

module.exports = router;