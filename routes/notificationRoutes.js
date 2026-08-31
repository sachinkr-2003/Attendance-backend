const express = require('express');
const router = express.Router();
const c = require('../controllers/notificationController');
router.post('/send', c.sendNotification);
router.get('/me', c.myNotifications);
router.put('/:id/read', c.markAsRead);
module.exports = router;