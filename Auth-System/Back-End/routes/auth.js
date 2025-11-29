const express = require('express');
const { login, register } = require('../controllers/authController');
const router = express.Router();

// http://localhost:3000/api/v1/auth/login
router.post('/auth/login', login);
router.post('/auth/register', register);

module.exports = router;