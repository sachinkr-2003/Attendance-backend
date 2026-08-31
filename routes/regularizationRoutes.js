const express = require('express');
const router = express.Router();
const c = require('../controllers/regularizationController');
router.post('/apply', c.createRegularization);
router.get('/', c.getAllRegularizations);
router.put('/:id/approve', c.approveRegularization);
router.put('/:id/reject', c.rejectRegularization);
module.exports = router;