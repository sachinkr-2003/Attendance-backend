const Face = require('../models/Face');

exports.createFace = async (req, res) => {
  try {
    const data = new Face(req.body);
    await data.save();
    res.status(201).json({ message: 'Face created successfully', data });
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getAllFaces = async (req, res) => {
  try {
    const data = await Face.find();
    res.json(data);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getFaceById = async (req, res) => {
  try {
    const data = await Face.findById(req.params.id);
    if (!data) return res.status(404).json({ message: 'Not found' });
    res.json(data);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.updateFace = async (req, res) => {
  try {
    const data = await Face.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: 'Face updated', data });
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.deleteFace = async (req, res) => {
  try {
    await Face.findByIdAndDelete(req.params.id);
    res.json({ message: 'Face deleted' });
  } catch (error) { res.status(500).json({ error: error.message }); }
};
