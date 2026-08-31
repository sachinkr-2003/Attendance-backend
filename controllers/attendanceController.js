const Attendance = require('../models/Attendance');

exports.punchIn = async (req, res) => {
  try {
    const { inLocation } = req.body;
    const date = new Date().setHours(0,0,0,0);
    let record = await Attendance.findOne({ user: req.user.id, date });
    if(record && record.checkIn) return res.status(400).json({ message: 'Already punched in today' });
    if(!record) record = new Attendance({ user: req.user.id, date });
    record.checkIn = new Date();
    record.inLocation = inLocation;
    record.status = 'Present';
    await record.save();
    res.json({ message: 'Punched In Successfully', record });
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.punchOut = async (req, res) => {
  try {
    const { outLocation } = req.body;
    const date = new Date().setHours(0,0,0,0);
    let record = await Attendance.findOne({ user: req.user.id, date });
    if(!record || !record.checkIn) return res.status(400).json({ message: 'Must punch in first' });
    record.checkOut = new Date();
    record.outLocation = outLocation;
    await record.save();
    res.json({ message: 'Punched Out Successfully', record });
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.myAttendance = async (req, res) => {
  try {
    const records = await Attendance.find({ user: req.user.id }).sort({ date: -1 });
    res.json(records);
  } catch (error) { res.status(500).json({ error: error.message }); }
};