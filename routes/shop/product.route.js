const express = require('express')
const { stringify } = require('node:querystring')
const router = express.Router()

router.route('/')
    .get((req, res) => res.json({ 
        pname: 'Banana', 
        price: '50',
        qty: '1',
        unit: 'kg'
    }))
    .post((req,res) => res.json({
        message: "suceess",
        statuscode: 200,
        data: stringify(req),
        name: 'amiy'
    }))

module.exports = router