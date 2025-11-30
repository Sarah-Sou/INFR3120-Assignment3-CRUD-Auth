import mongoose from "mongoose";

// Connect to MongoDB
const connectDB = async () => {
    try {
        // Use the connection string from .env
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected");
    } catch (err) {
        console.error("Database connection error:", err);
        process.exit(1); // Stop the app if DB fails
    }
};

export default connectDB;
