require('dotenv').config();

module.exports = {
  port: parseInt(process.env.PORT, 10) || 4002,
  mongoUri: process.env.MONGO_URI || 'mongodb://localhost:27017/kpi_monitor_db',
};
