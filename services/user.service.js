const User = require('../models/user')
const bcrypt = require('bcryptjs')

async function createUser({ username, password, role = 'user' }) {
  const existing = await User.findOne({ username }).exec()
  if (existing) {
    const err = new Error('Username already exists')
    err.status = 409
    throw err
  }

  const passwordHash = await bcrypt.hash(password, 10)
  const user = new User({ username, passwordHash, role })
  await user.save()
  return { id: user._id, username: user.username, role: user.role }
}

async function getUserById(id) {
  const user = await User.findById(id).select('-passwordHash').exec()
  if (!user) {
    const err = new Error('User not found')
    err.status = 404
    throw err
  }
  return user
}

async function listUsers() {
  const users = await User.find().select('-passwordHash').exec()
  return users
}

async function updateUser(id, { username, password, role }) {
  const updates = {}
  if (username) updates.username = username
  if (typeof role !== 'undefined') updates.role = role
  if (password) updates.passwordHash = await bcrypt.hash(password, 10)

  const user = await User.findByIdAndUpdate(id, updates, { new: true }).select('-passwordHash').exec()
  if (!user) {
    const err = new Error('User not found')
    err.status = 404
    throw err
  }
  return user
}

async function deleteUser(id) {
  const user = await User.findByIdAndDelete(id).select('-passwordHash').exec()
  if (!user) {
    const err = new Error('User not found')
    err.status = 404
    throw err
  }
  return user
}

module.exports = {
  createUser,
  getUserById,
  listUsers,
  updateUser,
  deleteUser
}
