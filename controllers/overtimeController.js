const Overtime = require('../models/Overtime');

exports.createOvertime = async (req, res) => {
  try {
    const data = new Overtime(req.body);
    await data.save();
    res.status(201).json({ message: 'Overtime created successfully', data });
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getAllOvertimes = async (req, res) => {
  try {
    const data = await Overtime.find();
    res.json(data);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getOvertimeById = async (req, res) => {
  try {
    const data = await Overtime.findById(req.params.id);
    if (!data) return res.status(404).json({ message: 'Not found' });
    res.json(data);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.updateOvertime = async (req, res) => {
  try {
    const data = await Overtime.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: 'Overtime updated', data });
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.deleteOvertime = async (req, res) => {
  try {
    await Overtime.findByIdAndDelete(req.params.id);
    res.json({ message: 'Overtime deleted' });
  } catch (error) { res.status(500).json({ error: error.message }); }
};
