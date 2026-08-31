const Payroll = require('../models/Payroll');

exports.createPayroll = async (req, res) => {
  try { const data = new Payroll(req.body); await data.save(); res.status(201).json(data); } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.getAllPayrolls = async (req, res) => {
  try { res.json(await Payroll.find()); } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.getPayrollById = async (req, res) => {
  try { const data = await Payroll.findById(req.params.id); if(!data) return res.status(404).json({message: 'Not found'}); res.json(data); } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.updatePayroll = async (req, res) => {
  try { const data = await Payroll.findByIdAndUpdate(req.params.id, req.body, {new:true}); res.json(data); } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.deletePayroll = async (req, res) => {
  try { await Payroll.findByIdAndDelete(req.params.id); res.json({message: 'Deleted'}); } catch (err) { res.status(500).json({ error: err.message }); }
};
