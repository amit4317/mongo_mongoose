const express = require('express')
const router = express.Router();
const userController = require('../controllers/user.controller')
const validateSignup = require('../middleware/validateSignup')
const requireAuth = require('../middleware/auth')

// public signup
router.post('/signup', validateSignup, userController.signup)

// protected user management
router.get('/', requireAuth, userController.list)
router.get('/:id', requireAuth, userController.get)
router.put('/:id', requireAuth, userController.update)
router.delete('/:id', requireAuth, userController.remove)

module.exports = router
