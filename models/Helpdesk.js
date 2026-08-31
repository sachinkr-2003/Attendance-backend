const mongoose = require('mongoose');

const HelpdeskSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  status: { type: String, default: 'Active' }
}, { timestamps: true });

module.exports = mongoose.model('Helpdesk', HelpdeskSchema);
