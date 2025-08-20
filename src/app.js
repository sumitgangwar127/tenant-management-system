// src/app.js
const express = require('express');
require('dotenv').config();
const { connectDB } = require('./config/db');

const app = express();

// Middleware
app.use(express.json());

// Health check
app.get('/', (req, res) => res.send('🏡 Tenant Management API is running'));

// Connect DB
connectDB();

// Export app
module.exports = app;
