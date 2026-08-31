const express = require('express');
const router = express.Router();
const { createFace, getAllFaces, getFaceById, updateFace, deleteFace } = require('../controllers/faceController');

router.post('/', createFace);
router.get('/', getAllFaces);
router.get('/:id', getFaceById);
router.put('/:id', updateFace);
router.delete('/:id', deleteFace);

module.exports = router;
