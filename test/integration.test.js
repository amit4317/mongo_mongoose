const request = require('supertest')
const mongoose = require('mongoose')
const { MongoMemoryServer } = require('mongodb-memory-server')
const bcrypt = require('bcryptjs')
const User = require('../models/user')
const app = require('../index')

describe('Auth integration (with in-memory MongoDB)', () => {
  let mongod
  let token

  beforeAll(async () => {
    mongod = await MongoMemoryServer.create()
    const uri = mongod.getUri()
    await mongoose.connect(uri)

    // seed a user into the in-memory DB
    const passwordHash = await bcrypt.hash('password', 10)
    await User.create({ username: 'admin', passwordHash, role: 'admin' })
  })

  afterAll(async () => {
    await mongoose.disconnect()
    if (mongod) await mongod.stop()
  })

  test('POST /jwt should return token for valid credentials', async () => {
    const res = await request(app)
      .post('/jwt')
      .send({ uname: 'admin', pass: 'password' })
      .expect(200)

    expect(res.body).toHaveProperty('token')
    expect(res.body).toHaveProperty('user')
    token = res.body.token
  })

  test('GET /profile should require auth and return protected resource', async () => {
    // without token
    await request(app).get('/profile').expect(401)

    // with token
    const res = await request(app)
      .get('/profile')
      .set('Authorization', `Bearer ${token}`)
      .expect(200)

    expect(res.body).toHaveProperty('name')
  })
})
