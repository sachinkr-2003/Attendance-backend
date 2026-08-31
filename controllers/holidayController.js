const Holiday = require('../models/Holiday');

exports.createHoliday = async (req, res) => {
  try {
    const data = new Holiday(req.body);
    await data.save();
    res.status(201).json({ message: 'Holiday created successfully', data });
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getAllHolidays = async (req, res) => {
  try {
    const data = await Holiday.find();
    res.json(data);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getHolidayById = async (req, res) => {
  try {
    const data = await Holiday.findById(req.params.id);
    if (!data) return res.status(404).json({ message: 'Not found' });
    res.json(data);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.updateHoliday = async (req, res) => {
  try {
    const data = await Holiday.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: 'Holiday updated', data });
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.deleteHoliday = async (req, res) => {
  try {
    await Holiday.findByIdAndDelete(req.params.id);
    res.json({ message: 'Holiday deleted' });
  } catch (error) { res.status(500).json({ error: error.message }); }
};
