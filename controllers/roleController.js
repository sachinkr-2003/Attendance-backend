const Role = require('../models/Role');

exports.createRole = async (req, res) => {
  try {
    const data = new Role(req.body);
    await data.save();
    res.status(201).json({ message: 'Role created successfully', data });
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getAllRoles = async (req, res) => {
  try {
    const data = await Role.find();
    res.json(data);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getRoleById = async (req, res) => {
  try {
    const data = await Role.findById(req.params.id);
    if (!data) return res.status(404).json({ message: 'Not found' });
    res.json(data);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.updateRole = async (req, res) => {
  try {
    const data = await Role.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: 'Role updated', data });
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.deleteRole = async (req, res) => {
  try {
    await Role.findByIdAndDelete(req.params.id);
    res.json({ message: 'Role deleted' });
  } catch (error) { res.status(500).json({ error: error.message }); }
};
