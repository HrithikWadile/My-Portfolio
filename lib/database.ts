import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI!;

const connectToDatabase = async () => {
  const connectionState = mongoose.connection.readyState;

  if (connectionState === 1) {
    return;
  } 

  if (connectionState === 2) {
    return;
  }

  try {
    await mongoose.connect(MONGODB_URI, {
      dbName: "portfolio",
      bufferCommands: true,
    });
  } catch (err: any) {
    throw new Error(`Database connection failed: ${err.message}`);
  }
};

export default connectToDatabase;
 