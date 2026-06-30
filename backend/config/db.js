import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const connURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/blood_donor_finder';
    const conn = await mongoose.connect(connURI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}. Express server will remain running and attempt to reconnect.`);
  }
};

export default connectDB;
