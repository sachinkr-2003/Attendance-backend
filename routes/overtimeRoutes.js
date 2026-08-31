const express = require('express');
const router = express.Router();
const { createOvertime, getAllOvertimes, getOvertimeById, updateOvertime, deleteOvertime } = require('../controllers/overtimeController');

router.post('/', createOvertime);
router.get('/', getAllOvertimes);
router.get('/:id', getOvertimeById);
router.put('/:id', updateOvertime);
router.delete('/:id', deleteOvertime);

module.exports = router;
