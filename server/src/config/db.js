const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const User = require('../models/User');
const { seedDatabase } = require('../utils/seed');

let memoryServer = null;

/**
 * Connect to MongoDB using MONGO_URI when valid, or fall back to an in-memory
 * MongoDB instance for local development and seed demo data automatically.
 */
const connectDB = async () => {
  try {
    const rawUri = (process.env.MONGO_URI || '').trim();
    const hasMongoUri = /^mongodb(\+srv)?:\/\//.test(rawUri);

    let mongoUri = rawUri;
    let usingMemory = false;

    if (!hasMongoUri) {
      const { MongoMemoryServer } = require('mongodb-memory-server');
      const localBinDir = path.resolve(__dirname, '../../../../mongodb-binaries');
      let options = {};
      if (fs.existsSync(localBinDir)) {
        const binFile = fs.readdirSync(localBinDir).find((f) => f.startsWith('mongod-'));
        if (binFile) {
          options = { binary: { systemBinary: path.join(localBinDir, binFile) } };
        } else {
          options = { binary: { downloadDir: localBinDir } };
        }
      }
      memoryServer = await MongoMemoryServer.create(options);
      mongoUri = memoryServer.getUri('smarthire');
      usingMemory = true;
    }

    const conn = await mongoose.connect(mongoUri);
    console.log(
      usingMemory
        ? `✅ In-memory MongoDB connected: ${conn.connection.host}`
        : `✅ MongoDB connected: ${conn.connection.host}`
    );

    if (usingMemory && (await User.countDocuments()) === 0) {
      await seedDatabase({ clear: false });
    }
  } catch (err) {
    console.error(`❌ MongoDB connection error: ${err.message}`);
    process.exit(1);
  }
};

const disconnectDB = async () => {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
};

module.exports = connectDB;
module.exports.disconnectDB = disconnectDB;
