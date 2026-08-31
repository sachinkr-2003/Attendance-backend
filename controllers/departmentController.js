const Department = require('../models/Department');

exports.createDepartment = async (req, res) => {
  try {
    const data = new Department(req.body);
    await data.save();
    res.status(201).json({ message: 'Department created successfully', data });
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getAllDepartments = async (req, res) => {
  try {
    const data = await Department.find();
    res.json(data);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getDepartmentById = async (req, res) => {
  try {
    const data = await Department.findById(req.params.id);
    if (!data) return res.status(404).json({ message: 'Not found' });
    res.json(data);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.updateDepartment = async (req, res) => {
  try {
    const data = await Department.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: 'Department updated', data });
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.deleteDepartment = async (req, res) => {
  try {
    await Department.findByIdAndDelete(req.params.id);
    res.json({ message: 'Department deleted' });
  } catch (error) { res.status(500).json({ error: error.message }); }
};
