const express = require('express');
const router = express.Router();
const { createWfh, getAllWfhs, getWfhById, updateWfh, deleteWfh } = require('../controllers/wfhController');

router.post('/', createWfh);
router.get('/', getAllWfhs);
router.get('/:id', getWfhById);
router.put('/:id', updateWfh);
router.delete('/:id', deleteWfh);

module.exports = router;
