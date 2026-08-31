const Report = require('../models/Report');

exports.createReport = async (req, res) => {
  try {
    const data = new Report(req.body);
    await data.save();
    res.status(201).json({ message: 'Report created successfully', data });
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getAllReports = async (req, res) => {
  try {
    const data = await Report.find();
    res.json(data);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getReportById = async (req, res) => {
  try {
    const data = await Report.findById(req.params.id);
    if (!data) return res.status(404).json({ message: 'Not found' });
    res.json(data);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.updateReport = async (req, res) => {
  try {
    const data = await Report.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: 'Report updated', data });
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.deleteReport = async (req, res) => {
  try {
    await Report.findByIdAndDelete(req.params.id);
    res.json({ message: 'Report deleted' });
  } catch (error) { res.status(500).json({ error: error.message }); }
};
