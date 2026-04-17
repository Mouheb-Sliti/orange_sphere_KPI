const app = require('./app');
const connectDB = require('./db');
const config = require('./config');

async function start() {
  try {
    await connectDB();
  } catch (err) {
    console.error('Failed to connect to MongoDB:', err.message);
    process.exit(1);
  }

  app.listen(config.port, () => {
    console.log(`KPI Monitor service running on port ${config.port}`);
  });
}

start();
