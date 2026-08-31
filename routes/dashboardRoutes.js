const express = require('express');
const router = express.Router();
const { createDashboard, getAllDashboards, getDashboardById, updateDashboard, deleteDashboard } = require('../controllers/dashboardController');

router.post('/', createDashboard);
router.get('/', getAllDashboards);
router.get('/:id', getDashboardById);
router.put('/:id', updateDashboard);
router.delete('/:id', deleteDashboard);

module.exports = router;
