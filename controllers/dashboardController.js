const Dashboard = require('../models/Dashboard');

exports.createDashboard = async (req, res) => {
  try {
    const data = new Dashboard(req.body);
    await data.save();
    res.status(201).json({ message: 'Dashboard created successfully', data });
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getAllDashboards = async (req, res) => {
  try {
    const data = await Dashboard.find();
    res.json(data);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getDashboardById = async (req, res) => {
  try {
    const data = await Dashboard.findById(req.params.id);
    if (!data) return res.status(404).json({ message: 'Not found' });
    res.json(data);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.updateDashboard = async (req, res) => {
  try {
    const data = await Dashboard.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: 'Dashboard updated', data });
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.deleteDashboard = async (req, res) => {
  try {
    await Dashboard.findByIdAndDelete(req.params.id);
    res.json({ message: 'Dashboard deleted' });
  } catch (error) { res.status(500).json({ error: error.message }); }
};
