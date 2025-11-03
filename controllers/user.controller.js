const userService = require('../services/user.service')

async function signup(req, res, next) {
  try {
    const { uname, pass } = req.body
    const user = await userService.createUser({ username: uname, password: pass })
    return res.status(201).json({ message: 'User created', user })
  } catch (err) {
    next(err)
  }
}

async function list(req, res, next) {
  try {
    const users = await userService.listUsers()
    return res.json({ users })
  } catch (err) { next(err) }
}

async function get(req, res, next) {
  try {
    const { id } = req.params
    // allow admins or the user themselves
    if (req.user.role !== 'admin' && String(req.user.id) !== String(id)) {
      return res.status(403).json({ message: 'Forbidden' })
    }
    const user = await userService.getUserById(id)
    return res.json({ user })
  } catch (err) { next(err) }
}

async function update(req, res, next) {
  try {
    const { id } = req.params
    if (req.user.role !== 'admin' && String(req.user.id) !== String(id)) {
      return res.status(403).json({ message: 'Forbidden' })
    }
    const { uname, pass, role } = req.body
    const user = await userService.updateUser(id, { username: uname, password: pass, role })
    return res.json({ message: 'User updated', user })
  } catch (err) { next(err) }
}

async function remove(req, res, next) {
  try {
    const { id } = req.params
    if (req.user.role !== 'admin' && String(req.user.id) !== String(id)) {
      return res.status(403).json({ message: 'Forbidden' })
    }
    await userService.deleteUser(id)
    return res.json({ message: 'User deleted' })
  } catch (err) { next(err) }
}

module.exports = { signup, list, get, update, remove }
