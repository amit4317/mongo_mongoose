const express = require('express')
const router = express.Router()
const shopRoute = require('./shop.route')
const productRoute = require('./product.route')

router.use('/shop', shopRoute)
router.use('/product', productRoute)

module.exports = router;