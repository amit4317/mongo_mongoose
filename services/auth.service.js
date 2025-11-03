const jwt = require('jsonwebtoken')
const { JWT_SECRET, JWT_EXPIRES_IN } = require('../config/jwt.config')
const mongoose = require('mongoose')
const User = require('../models/user')
const bcrypt = require('bcryptjs')

// validateCredentials uses DB (Mongoose) + bcryptjs when a DB connection is active.
// If no DB connection is available, it falls back to the original in-memory admin/password.
async function validateCredentials(username, password) {
    try {
        if (mongoose.connection && mongoose.connection.readyState === 1) {
            const user = await User.findOne({ username }).exec()
            if (user) {
                const match = await bcrypt.compare(password, user.passwordHash)
                if (match) return { id: user._id, username: user.username, role: user.role }
                return null
            }
        }
    } catch (err) {
        // non-fatal: log and fall back
        console.error('validateCredentials DB error:', err && err.message)
    }

    // fallback to previous behavior so the app works without a DB seeded
    if (username === 'admin' && password === 'password') {
        return { id: 1, username: 'admin', role: 'admin' }
    }

    return null
}

function generateToken(payload) {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN })
}

async function login(username, password) {
    const user = await validateCredentials(username, password)
    if (!user) {
        const err = new Error('Invalid username or password')
        err.status = 401
        throw err
    }

    const token = generateToken({ id: user.id, username: user.username, role: user.role })
    return { user, token }
}

module.exports = {
    validateCredentials,
    generateToken,
    login
}