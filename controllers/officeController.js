const Office = require('../models/Office');

exports.createOffice = async (req, res) => {
  try {
    const data = new Office(req.body);
    await data.save();
    res.status(201).json({ message: 'Office created successfully', data });
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getAllOffices = async (req, res) => {
  try {
    const data = await Office.find();
    res.json(data);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getOfficeById = async (req, res) => {
  try {
    const data = await Office.findById(req.params.id);
    if (!data) return res.status(404).json({ message: 'Not found' });
    res.json(data);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.updateOffice = async (req, res) => {
  try {
    const data = await Office.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: 'Office updated', data });
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.deleteOffice = async (req, res) => {
  try {
    await Office.findByIdAndDelete(req.params.id);
    res.json({ message: 'Office deleted' });
  } catch (error) { res.status(500).json({ error: error.message }); }
};
