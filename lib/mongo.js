import mongoose from 'mongoose';

const connectionDB = {
  isConnected: null,
};

async function connectDB() {
  // Check if already connected
  if (connectDB.isConnected) {
    console.log('Already connected to the database');
    return;
  }

  try {
    // Connect to the database
    const db = await mongoose.connect(process.env.MONGO_URI || '', {});

    connectDB.isConnected = db.connections[0].readyState;

    console.log('Database connected successfully');
  } catch (error) {
    console.error('Database connection failed:', error);

    // Exit process in case of a connection error
    process.exit(1);
  }
}

export default connectDB;