const mongoose = require('mongoose');
const config = require('./config');

async function connectDB() {
  await mongoose.connect(config.mongoUri);
  console.log('KPI Monitor connected to MongoDB');
}

module.exports = connectDB;
