const express = require('express')
const router = express.Router()

router.get('/', (req, res)=>{
    res.json({
        shopid: 'shop0214',
        location: 'mayapuri',
        productType: ['veggies', 'fruits', 'meat']
    })
})

module.exports = router