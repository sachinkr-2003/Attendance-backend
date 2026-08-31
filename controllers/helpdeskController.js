const Helpdesk = require('../models/Helpdesk');

exports.createHelpdesk = async (req, res) => {
  try { const data = new Helpdesk(req.body); await data.save(); res.status(201).json(data); } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.getAllHelpdesks = async (req, res) => {
  try { res.json(await Helpdesk.find()); } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.getHelpdeskById = async (req, res) => {
  try { const data = await Helpdesk.findById(req.params.id); if(!data) return res.status(404).json({message: 'Not found'}); res.json(data); } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.updateHelpdesk = async (req, res) => {
  try { const data = await Helpdesk.findByIdAndUpdate(req.params.id, req.body, {new:true}); res.json(data); } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.deleteHelpdesk = async (req, res) => {
  try { await Helpdesk.findByIdAndDelete(req.params.id); res.json({message: 'Deleted'}); } catch (err) { res.status(500).json({ error: err.message }); }
};
