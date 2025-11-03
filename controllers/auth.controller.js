const authService = require('../services/auth.service')

async function login(req, res, next) {
    try {
        if (!req.body) {
            return res.status(400).json({ message: 'Client side error - No body data' })
        }

        const { uname, pass } = req.body

        const { user, token } = await authService.login(uname, pass)

        return res.json({ message: 'Logged in successfully', user, token })
    } catch (err) {
        // delegate to central error handler
        next(err)
    }
}

module.exports = { login }