const mongoose = require('mongoose');
const AttendanceSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, required: true },
  checkIn: { type: Date },
  inLocation: { type: String },
  checkOut: { type: Date },
  outLocation: { type: String },
  status: { type: String, enum: ['Present', 'Absent', 'Half Day', 'Late'], default: 'Absent' },
  regularization: {
    status: { type: String, enum: ['None', 'Pending', 'Approved', 'Rejected'], default: 'None' },
    reason: { type: String },
    oldTime: { type: String },
    newTime: { type: String }
  }
}, { timestamps: true });
module.exports = mongoose.model('Attendance', AttendanceSchema);