import bcryptjs from 'bcryptjs';
import dotenv from 'dotenv';
import UserModel from './models/user.model.js';
import connectDB from './config/connectDB.js';

dotenv.config();

// Connect to database
connectDB().then(async () => {
  try {
    // Check if admin user already exists
    const existingUser = await UserModel.findOne({ email: "developeranis@gmail.com" });
    
    if (existingUser) {
      console.log("Admin user already exists");
      process.exit(0);
    }

    // Hash the password
    const salt = await bcryptjs.genSalt(10);
    const hashedPassword = await bcryptjs.hash("admin@123", salt);

    // Create admin user
    const adminUser = new UserModel({
      name: "Admin User",
      email: "developeranis@gmail.com",
      password: hashedPassword,
      role: "ADMIN",
      verify_email: true,
      status: "Active"
    });

    // Save the user
    await adminUser.save();
    console.log("Admin user created successfully!");
    console.log("Email: developeranis@gmail.com");
    console.log("Password: admin@123");
    console.log("Role: ADMIN");
    
    process.exit(0);
  } catch (error) {
    console.error("Error creating admin user:", error);
    process.exit(1);
  }
});