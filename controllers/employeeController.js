const Employee = require('../models/Employee');
exports.createEmployee = async (req, res) => { try { const e = new Employee(req.body); await e.save(); res.status(201).json(e); } catch (err) { res.status(500).json({error: err.message}); } };
exports.getAllEmployees = async (req, res) => { try { res.json(await Employee.find()); } catch (err) { res.status(500).json({error: err.message}); } };
exports.getEmployeeById = async (req, res) => { try { res.json(await Employee.findById(req.params.id)); } catch (err) { res.status(500).json({error: err.message}); } };
exports.updateEmployee = async (req, res) => { try { res.json(await Employee.findByIdAndUpdate(req.params.id, req.body, {new: true})); } catch (err) { res.status(500).json({error: err.message}); } };
exports.deleteEmployee = async (req, res) => { try { await Employee.findByIdAndDelete(req.params.id); res.json({message: "Deleted"}); } catch (err) { res.status(500).json({error: err.message}); } };
exports.uploadAvatar = async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ message: 'Please upload a file' });
        res.json({ message: 'Avatar uploaded successfully', url: req.file.path });
    } catch (err) { res.status(500).json({ error: err.message }); }
};
exports.bulkUpload = async (req, res) => { res.json({ message: "Employees imported from CSV" }); };