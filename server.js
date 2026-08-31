require('dotenv').config();
const express = require('express');
const cors = require('cors');

// Import Routes
const authRoutes = require('./routes/authRoutes');
const attendanceRoutes = require('./routes/attendanceRoutes');
const leaveRoutes = require('./routes/leaveRoutes');
const employeeRoutes = require('./routes/employeeRoutes');
const officeRoutes = require('./routes/officeRoutes');
const shiftRoutes = require('./routes/shiftRoutes');
const holidayRoutes = require('./routes/holidayRoutes');
const departmentRoutes = require('./routes/departmentRoutes');
const designationRoutes = require('./routes/designationRoutes');
const regularizationRoutes = require('./routes/regularizationRoutes');
const overtimeRoutes = require('./routes/overtimeRoutes');
const deviceRoutes = require('./routes/deviceRoutes');
const faceRoutes = require('./routes/faceRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const reportRoutes = require('./routes/reportRoutes');
const notificationRoutes = require('./routes/notificationRoutes');
const documentRoutes = require('./routes/documentRoutes');
const roleRoutes = require('./routes/roleRoutes');
const auditlogRoutes = require('./routes/auditlogRoutes');
const settingRoutes = require('./routes/settingRoutes');
const helpdeskRoutes = require('./routes/helpdeskRoutes');
const payrollRoutes = require('./routes/payrollRoutes');
const wfhRoutes = require('./routes/wfhRoutes');

// Database Connection
const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/svg_attendance')
  .then(() => console.log('MongoDB Local Database Connected Successfully!'))
  .catch((err) => console.log('MongoDB Connection Error:', err.message));

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/leaves', leaveRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/offices', officeRoutes);
app.use('/api/shifts', shiftRoutes);
app.use('/api/holidays', holidayRoutes);
app.use('/api/departments', departmentRoutes);
app.use('/api/designations', designationRoutes);
app.use('/api/regularizations', regularizationRoutes);
app.use('/api/overtimes', overtimeRoutes);
app.use('/api/devices', deviceRoutes);
app.use('/api/faces', faceRoutes);
app.use('/api/dashboards', dashboardRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/documents', documentRoutes);
app.use('/api/roles', roleRoutes);
app.use('/api/auditlogs', auditlogRoutes);
app.use('/api/settings', settingRoutes);
app.use('/api/helpdesks', helpdeskRoutes);
app.use('/api/payrolls', payrollRoutes);
app.use('/api/wfhs', wfhRoutes);

app.get('/', (req, res) => {
    res.send('SVG Attendance Backend API is running!');
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
