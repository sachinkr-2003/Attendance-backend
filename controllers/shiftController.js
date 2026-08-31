const Shift = require('../models/Shift');

exports.createShift = async (req, res) => {
  try {
    const data = new Shift(req.body);
    await data.save();
    res.status(201).json({ message: 'Shift created successfully', data });
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getAllShifts = async (req, res) => {
  try {
    const data = await Shift.find();
    res.json(data);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getShiftById = async (req, res) => {
  try {
    const data = await Shift.findById(req.params.id);
    if (!data) return res.status(404).json({ message: 'Not found' });
    res.json(data);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.updateShift = async (req, res) => {
  try {
    const data = await Shift.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: 'Shift updated', data });
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.deleteShift = async (req, res) => {
  try {
    await Shift.findByIdAndDelete(req.params.id);
    res.json({ message: 'Shift deleted' });
  } catch (error) { res.status(500).json({ error: error.message }); }
};
