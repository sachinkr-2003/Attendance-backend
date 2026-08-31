const AuditLog = require('../models/AuditLog');

exports.createAuditLog = async (req, res) => {
  try {
    const data = new AuditLog(req.body);
    await data.save();
    res.status(201).json({ message: 'AuditLog created successfully', data });
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getAllAuditLogs = async (req, res) => {
  try {
    const data = await AuditLog.find();
    res.json(data);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getAuditLogById = async (req, res) => {
  try {
    const data = await AuditLog.findById(req.params.id);
    if (!data) return res.status(404).json({ message: 'Not found' });
    res.json(data);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.updateAuditLog = async (req, res) => {
  try {
    const data = await AuditLog.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: 'AuditLog updated', data });
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.deleteAuditLog = async (req, res) => {
  try {
    await AuditLog.findByIdAndDelete(req.params.id);
    res.json({ message: 'AuditLog deleted' });
  } catch (error) { res.status(500).json({ error: error.message }); }
};
