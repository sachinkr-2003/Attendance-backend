const express = require('express');
const router = express.Router();
const { createHelpdesk, getAllHelpdesks, getHelpdeskById, updateHelpdesk, deleteHelpdesk } = require('../controllers/helpdeskController');

router.post('/', createHelpdesk);
router.get('/', getAllHelpdesks);
router.get('/:id', getHelpdeskById);
router.put('/:id', updateHelpdesk);
router.delete('/:id', deleteHelpdesk);

module.exports = router;
