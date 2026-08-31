const mongoose = require('mongoose');

// Temporary Mongoose Models for quick seeding
const userSchema = new mongoose.Schema({}, { strict: false });
const Employee = mongoose.model('Employee', userSchema);
const User = mongoose.model('User', userSchema); // Assuming Admin goes here

async function seedLevelZero() {
    console.log("Seeding Database Level 0...");
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/svg_attendance');
        console.log("MongoDB Connected for Seeding.");

        // Clear existing to start from 0
        await Employee.deleteMany({});
        await User.deleteMany({});
        
        console.log("Database cleared. Generating Mock 'Sachin Bhaskar'...");

        // Insert Level 0 Employee
        await Employee.create({
            employeeId: "SVG-1002",
            name: "Sachin Bhaskar",
            email: "sachin@svg.com",
            password: "password123", // Assuming backend handles this or plain text for temp test
            designation: "Software Developer",
            department: "IT",
            isActive: true,
            createdAt: new Date()
        });

        // Insert Level 0 Global Admin
        await User.create({
            username: "admin",
            password: "admin123", 
            email: "admin@svg.com",
            role: "admin",
            isActive: true
        });

        console.log("-----------------------------------------");
        console.log("SUCCESS! Seeding Complete!");
        console.log("Test Admin Login -> Username: admin, Password: admin123");
        console.log("Test Employee Login -> ID: SVG-1002, Password: password123");
        console.log("-----------------------------------------");
        process.exit(0);

    } catch (error) {
        console.error("Oops, seeding failed: ", error);
        process.exit(1);
    }
}

seedLevelZero();
