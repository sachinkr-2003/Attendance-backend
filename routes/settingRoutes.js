const express = require('express');
const router = express.Router();
const { createSetting, getAllSettings, getSettingById, updateSetting, deleteSetting } = require('../controllers/settingController');

router.post('/', createSetting);
router.get('/', getAllSettings);
router.get('/:id', getSettingById);
router.put('/:id', updateSetting);
router.delete('/:id', deleteSetting);

module.exports = router;
