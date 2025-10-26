const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');
dotenv.config();

const sequelize = new Sequelize({
  host: process.env.HOST,
  username: process.env.USER,
  password: process.env.PASSWORD,
  database: process.env.DATABASE,  // ✅ Now matches .env
  port: process.env.DB_PORT,
  dialect: 'mysql',
  logging: false,
});

// Test connection
sequelize.authenticate()
  .then(() => console.log('✅ Database Connected via Sequelize'))
  .catch(err => console.error('❌ Database connection failed:', err));

module.exports = sequelize;