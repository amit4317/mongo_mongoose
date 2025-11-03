const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const User = require('../models/user')

const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/mongo_mongoose_demo'

async function run() {
  try {
    await mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true })
    console.log('Connected to', MONGO)

    const username = 'admin'
    const password = 'password'
    const passwordHash = await bcrypt.hash(password, 10)

    const existing = await User.findOne({ username }).exec()
    if (existing) {
      console.log('User already exists, skipping create')
      process.exit(0)
    }

    const user = new User({ username, passwordHash, role: 'admin' })
    await user.save()
    console.log('Seed user created:', user.username)
    process.exit(0)
  } catch (err) {
    console.error('Seed failed:', err && err.message)
    process.exit(1)
  }
}

run()
