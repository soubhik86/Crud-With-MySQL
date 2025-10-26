const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

// Define Model
const Blog = sequelize.define('Blog', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
  },
}, {
  tableName: 'blog_table', // match your MySQL table name
  timestamps: false, // disable createdAt, updatedAt
});

module.exports = Blog;
