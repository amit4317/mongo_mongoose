const authService = require('../services/auth.service')

async function run() {
  try {
    const result = await authService.login('admin', 'password')
    console.log('Login result:', result)
  } catch (err) {
    console.error('Login failed:', err && err.message)
    process.exitCode = 1
  }
}

run()
