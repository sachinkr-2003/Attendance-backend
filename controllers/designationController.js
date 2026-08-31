const Designation = require('../models/Designation');

exports.createDesignation = async (req, res) => {
  try {
    const data = new Designation(req.body);
    await data.save();
    res.status(201).json({ message: 'Designation created successfully', data });
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getAllDesignations = async (req, res) => {
  try {
    const data = await Designation.find();
    res.json(data);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getDesignationById = async (req, res) => {
  try {
    const data = await Designation.findById(req.params.id);
    if (!data) return res.status(404).json({ message: 'Not found' });
    res.json(data);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.updateDesignation = async (req, res) => {
  try {
    const data = await Designation.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: 'Designation updated', data });
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.deleteDesignation = async (req, res) => {
  try {
    await Designation.findByIdAndDelete(req.params.id);
    res.json({ message: 'Designation deleted' });
  } catch (error) { res.status(500).json({ error: error.message }); }
};
