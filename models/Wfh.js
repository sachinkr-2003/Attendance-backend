const mongoose = require('mongoose');

const WfhSchema = new mongoose.Schema({
  empId: { type: String },
  startDate: { type: Date },
  endDate: { type: Date },
  reason: { type: String },
  status: { type: String, default: 'Pending' }
}, { timestamps: true });

module.exports = mongoose.model('Wfh', WfhSchema);
