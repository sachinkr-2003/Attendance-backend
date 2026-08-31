const Wfh = require('../models/Wfh');

exports.createWfh = async (req, res) => {
  try { const data = new Wfh(req.body); await data.save(); res.status(201).json(data); } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.getAllWfhs = async (req, res) => {
  try { res.json(await Wfh.find()); } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.getWfhById = async (req, res) => {
  try { const data = await Wfh.findById(req.params.id); if(!data) return res.status(404).json({message: 'Not found'}); res.json(data); } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.updateWfh = async (req, res) => {
  try { const data = await Wfh.findByIdAndUpdate(req.params.id, req.body, {new:true}); res.json(data); } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.deleteWfh = async (req, res) => {
  try { await Wfh.findByIdAndDelete(req.params.id); res.json({message: 'Deleted'}); } catch (err) { res.status(500).json({ error: err.message }); }
};
