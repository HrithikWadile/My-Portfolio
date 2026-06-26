import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

const connectToDatabase = async () => {
  if (!MONGODB_URI) {
    throw new Error("MONGODB_URI environment variable is not set");
  }

  const connectionState = mongoose.connection.readyState;

  if (connectionState === 1 || connectionState === 2) {
    return;
  }

  try {
    await mongoose.connect(MONGODB_URI, {
      dbName: "portfolio",
      bufferCommands: false,
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000,
    });
  } catch (err: any) {
    throw new Error(`Database connection failed: ${err.message}`);
  }
};

export default connectToDatabase;
 