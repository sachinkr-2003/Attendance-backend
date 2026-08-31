const Leave = require('../models/Leave');

exports.applyLeave = async (req, res) => {
  try {
    const { type, startDate, endDate, reason } = req.body;
    const leave = new Leave({ user: req.user.id, type, startDate, endDate, reason });
    await leave.save();
    res.status(201).json({ message: 'Leave Applied Request Submitted', leave });
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.myLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(leaves);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.adminGetAllLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find().populate('user', 'name empId department').sort({ createdAt: -1 });
    res.json(leaves);
  } catch (error) { res.status(500).json({ error: error.message }); }
};