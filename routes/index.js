
const express = require('express')
const router = express.Router()
const userRoute = require('./user.js')
const profileRoute = require('./profile.js')
const shopRoute = require('./shop')
const jsonRoute = require('./json.js')
const jwtauthRoute = require('./jwt.js')

router.use('/user', userRoute )
router.use('/profile', profileRoute)
router.use('/shop', shopRoute)
router.use('/json', jsonRoute)
router.use('/jwt', jwtauthRoute)

module.exports = router;


