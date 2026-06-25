import mongoose from "mongoose";

export default class Connection {
  private static instance: Connection | null = null;
  private uri: string;

  private constructor(uri: string) {
    this.uri = uri;
  }

  static getInstance(uri: string): Connection {
    if (!Connection.instance) {
      Connection.instance = new Connection(uri);
    }
    return Connection.instance;
  }

  async connect(): Promise<void> {
    if (mongoose.connection.readyState === 1) {
      console.log("MongoDB already connected");
      return;
    }
    await mongoose.connect(this.uri);
    console.log(`MongoDB connected: ${this.uri}`);
  }

  async disconnect(): Promise<void> {
    await mongoose.disconnect();
    Connection.instance = null;
    console.log("MongoDB disconnected");
  }
}
