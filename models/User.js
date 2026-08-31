const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
  empId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['Employee', 'Admin'], default: 'Employee' },
  department: { type: String },
  deviceId: { type: String }, // For device binding
  deviceStatus: { type: String, enum: ['Pending', 'Approved', 'Blocked'], default: 'Pending' }
}, { timestamps: true });
module.exports = mongoose.model('User', UserSchema);