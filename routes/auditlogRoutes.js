const express = require('express');
const router = express.Router();
const { createAuditLog, getAllAuditLogs, getAuditLogById, updateAuditLog, deleteAuditLog } = require('../controllers/auditlogController');

router.post('/', createAuditLog);
router.get('/', getAllAuditLogs);
router.get('/:id', getAuditLogById);
router.put('/:id', updateAuditLog);
router.delete('/:id', deleteAuditLog);

module.exports = router;
