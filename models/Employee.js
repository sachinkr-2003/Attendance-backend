const mongoose = require('mongoose');

const EmployeeSchema = new mongoose.Schema({
  employeeId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String },
  phone: { type: String },
  password: { type: String, required: true },
  department: { type: String, default: 'IT' },
  designation: { type: String, default: 'Staff' },
  status: { type: String, enum: ['Active', 'Inactive'], default: 'Active' },
}, { timestamps: true, strict: false });

module.exports = mongoose.model('Employee', EmployeeSchema);
