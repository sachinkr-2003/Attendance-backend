const express = require('express');
const router = express.Router();
const upload = require('../middlewares/uploadMiddleware');
const c = require('../controllers/employeeController');

router.post('/', c.createEmployee);
router.get('/', c.getAllEmployees);
router.get('/:id', c.getEmployeeById);
router.put('/:id', c.updateEmployee);
router.delete('/:id', c.deleteEmployee);
router.post('/bulk-upload', c.bulkUpload);
router.post('/:id/avatar', upload.single('avatar'), c.uploadAvatar);
module.exports = router;