const express = require('express')
const router = express.Router()
const { login } = require('../controllers/auth.controller')
const validateLogin = require('../middleware/validateLogin')

// express.json() is applied at app level (index.js)
router.post('/', validateLogin, login)

module.exports = router