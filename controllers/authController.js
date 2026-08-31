const Employee = require('../models/Employee');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  // Not used directly from Flutter for Level 0
};

exports.login = async (req, res) => {
  try {
    const { employeeId, password } = req.body;
    
    // Admin login override for Web Panel support
    if (employeeId === 'admin' && password === 'admin123') {
       const token = jwt.sign({ id: 'admin-id', role: 'admin' }, process.env.JWT_SECRET || 'secret', { expiresIn: '1d' });
       return res.json({ token, user: { name: 'Admin', role: 'admin' } });
    }

    // Checking Employee collection that Admin Panel populates
    const user = await Employee.findOne({ employeeId });
    if (!user) return res.status(404).json({ message: 'Error: Employee ID not found in system' });
    
    // Direct string match since React Admin creates standard string passwords. (In prod: bcrypt required)
    if (password !== user.password) {
       return res.status(400).json({ message: 'Error: Invalid Password entered' });
    }
    
    const token = jwt.sign({ id: user._id, role: 'Employee' }, process.env.JWT_SECRET || 'secret', { expiresIn: '1d' });
    res.json({ token, user: { id: user._id, employeeId: user.employeeId, name: user.name } });
  } catch (error) { res.status(500).json({ error: error.message }); }
};