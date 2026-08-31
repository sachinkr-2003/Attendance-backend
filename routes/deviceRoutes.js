const express = require('express');
const router = express.Router();
const c = require('../controllers/deviceController');
router.post('/bind', c.bindDevice);
router.get('/', c.getAllDevices);
router.put('/:id/approve', c.approveDevice);
router.put('/:id/block', c.blockDevice);
module.exports = router;