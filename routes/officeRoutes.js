const express = require('express');
const router = express.Router();
const { createOffice, getAllOffices, getOfficeById, updateOffice, deleteOffice } = require('../controllers/officeController');

router.post('/', createOffice);
router.get('/', getAllOffices);
router.get('/:id', getOfficeById);
router.put('/:id', updateOffice);
router.delete('/:id', deleteOffice);

module.exports = router;
