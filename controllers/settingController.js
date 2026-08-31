const Setting = require('../models/Setting');

exports.createSetting = async (req, res) => {
  try {
    const data = new Setting(req.body);
    await data.save();
    res.status(201).json({ message: 'Setting created successfully', data });
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getAllSettings = async (req, res) => {
  try {
    const data = await Setting.find();
    res.json(data);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getSettingById = async (req, res) => {
  try {
    const data = await Setting.findById(req.params.id);
    if (!data) return res.status(404).json({ message: 'Not found' });
    res.json(data);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.updateSetting = async (req, res) => {
  try {
    const data = await Setting.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: 'Setting updated', data });
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.deleteSetting = async (req, res) => {
  try {
    await Setting.findByIdAndDelete(req.params.id);
    res.json({ message: 'Setting deleted' });
  } catch (error) { res.status(500).json({ error: error.message }); }
};
