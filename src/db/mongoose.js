const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('Missing MONGODB_URI in environment. Set it in .env or environment variables.');
}

const connect = async () => {
  if (!MONGODB_URI) throw new Error('MONGODB_URI is not defined');
  mongoose.set('strictQuery', false);
  await mongoose.connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
  const db = mongoose.connection;
  db.on('error', (err) => console.error('MongoDB connection error:', err));
  db.once('open', () => console.log('Connected to MongoDB'));
  return db;
};

const disconnect = async () => {
  await mongoose.disconnect();
};

module.exports = { connect, disconnect, mongoose };
