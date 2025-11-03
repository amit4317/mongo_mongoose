const express = require('express')
const router = express.Router()
const requireAuth = require('../middleware/auth')

// protect profile with JWT auth; req.user will be available after auth
router.get('/', requireAuth, (req, res) => {
    const user = req.user || { username: 'guest' }
    res.json({
        name: user.username || 'amit',
        age: '20',
        gender: 'male',
        city: 'delhi'
    })
})

module.exports = router;