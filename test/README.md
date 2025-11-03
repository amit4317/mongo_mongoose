# 📁 `/test` - Test Files

## Purpose
**Automated tests** to verify your code works correctly. Tests catch bugs early, document expected behavior, and enable confident refactoring.

---

## 📄 Files in This Folder

### `integration.test.js`
**What it does:**
- Tests API endpoints with Supertest
- Uses in-memory MongoDB for testing
- Tests authentication flow
- Verifies protected routes work

**Key Learning:**
```javascript
describe('Auth integration', () => {
  let mongod
  let token
  
  beforeAll(async () => {
    // Setup: Connect to in-memory MongoDB
    mongod = await MongoMemoryServer.create()
    await mongoose.connect(mongod.getUri())
    
    // Seed test data
    const passwordHash = await bcrypt.hash('password', 10)
    await User.create({ username: 'admin', passwordHash, role: 'admin' })
  })
  
  afterAll(async () => {
    // Cleanup: Disconnect database
    await mongoose.disconnect()
    if (mongod) await mongod.stop()
  })
  
  test('POST /jwt should return token', async () => {
    const res = await request(app)
      .post('/jwt')
      .send({ uname: 'admin', pass: 'password' })
      .expect(200)
    
    expect(res.body).toHaveProperty('token')
  })
})
```

### `test_auth.js`
**What it does:**
- Additional auth tests
- Tests different authentication scenarios

---

## 🎓 What Can Go Here

### ✅ Good Examples:
- `integration.test.js` - End-to-end API tests
- `unit.test.js` - Individual function tests
- `auth.test.js` - Authentication tests
- `user.test.js` - User operations tests
- `models.test.js` - Database model tests
- Test utilities and fixtures

### ❌ Bad Examples:
- Production code
- Seed scripts (belongs in /scripts)
- Application setup files

---

## 🔧 Testing Tools Used

### 1. **Jest**
Test runner and assertion library:
```javascript
test('description', () => {
  expect(1 + 1).toBe(2)
})

describe('feature', () => {
  test('case 1', () => { /* ... */ })
  test('case 2', () => { /* ... */ })
})
```

### 2. **Supertest**
Test HTTP endpoints:
```javascript
const request = require('supertest')
const app = require('../index')

test('GET /users', async () => {
  const res = await request(app)
    .get('/users')
    .expect(200)
  
  expect(res.body).toHaveProperty('users')
})
```

### 3. **mongodb-memory-server**
In-memory MongoDB for testing:
```javascript
const { MongoMemoryServer } = require('mongodb-memory-server')

let mongod
beforeAll(async () => {
  mongod = await MongoMemoryServer.create()
  await mongoose.connect(mongod.getUri())
})
```

---

## 📝 Types of Tests

### 1. **Unit Tests**
Test individual functions:
```javascript
// services/user.service.js
function calculateTotal(price, quantity) {
  return price * quantity
}

// test/unit.test.js
describe('calculateTotal', () => {
  it('should multiply price by quantity', () => {
    expect(calculateTotal(10, 2)).toBe(20)
  })
})
```

### 2. **Integration Tests**
Test API endpoints:
```javascript
// test/integration.test.js
describe('POST /users/signup', () => {
  it('should create a new user', async () => {
    const res = await request(app)
      .post('/users/signup')
      .send({ uname: 'testuser', pass: 'password123' })
      .expect(201)
    
    expect(res.body).toHaveProperty('user')
    expect(res.body.user.username).toBe('testuser')
  })
  
  it('should reject duplicate username', async () => {
    await request(app).post('/users/signup')
      .send({ uname: 'testuser', pass: 'password123' })
    
    const res = await request(app).post('/users/signup')
      .send({ uname: 'testuser', pass: 'password123' })
      .expect(409)  // Conflict
  })
})
```

### 3. **Auth Tests**
Test authentication flow:
```javascript
describe('Authentication', () => {
  it('should login with valid credentials', async () => {
    const res = await request(app)
      .post('/jwt')
      .send({ uname: 'admin', pass: 'password' })
      .expect(200)
    
    expect(res.body.token).toBeDefined()
  })
  
  it('should reject invalid credentials', async () => {
    await request(app)
      .post('/jwt')
      .send({ uname: 'admin', pass: 'wrong' })
      .expect(401)
  })
  
  it('should require auth for protected routes', async () => {
    await request(app).get('/profile').expect(401)
  })
})
```

---

## 🎯 Key Concepts for Learning

### 1. **Test Structure**
```javascript
describe('Feature Name', () => {
  beforeAll(() => {
    // Runs once before all tests
  })
  
  beforeEach(() => {
    // Runs before each test
  })
  
  test('should do something', () => {
    // Test case
  })
  
  afterEach(() => {
    // Runs after each test
  })
  
  afterAll(() => {
    // Runs once after all tests
  })
})
```

### 2. **Assertions**
```javascript
expect(value).toBe(expected)          // Exact equality
expect(value).toEqual(expected)       // Deep equality
expect(value).toBeTruthy()            // Truthy check
expect(value).toHaveProperty('key')   // Property exists
expect(array).toHaveLength(3)         // Array length
expect(string).toContain('substring') // Contains text
```

### 3. **Async Tests**
```javascript
test('async operation', async () => {
  const result = await someAsyncFunction()
  expect(result).toBe(expected)
})
```

### 4. **Test Isolation**
Each test should:
- Start fresh (clean database)
- Not depend on other tests
- Not modify shared state
- Clean up after itself

---

## 🔗 How This Folder Fits in the Architecture

```
Development Flow:
1. Write code (controllers, services, models)
2. Write tests in /test
3. Run: npm test
4. Fix bugs if tests fail
5. Refactor with confidence

CI/CD Flow:
1. Push code to repository
2. CI runs: npm test
3. Tests must pass before deploy
```

---

## 📚 Node.js/Express Concepts Demonstrated

- **Unit Testing** - Test individual functions
- **Integration Testing** - Test full workflows
- **Test Runners** - Jest
- **HTTP Testing** - Supertest
- **Test Fixtures** - Sample data
- **Mocks** - Fake dependencies
- **Test Isolation** - Independent tests
- **Async Testing** - Testing promises

---

## ⚠️ Common Mistakes to Avoid

1. ❌ **Not isolating tests**
   ```javascript
   // Bad - tests depend on order
   let count = 0
   
   test('should increment', () => {
     count++
     expect(count).toBe(1)  // First test passes
   })
   
   test('should increment again', () => {
     count++  // Depends on previous test!
     expect(count).toBe(2)  // Only works if first runs
   })
   ```

2. ❌ **Not cleaning up**
   ```javascript
   // Bad - data leaks between tests
   test('should create user', async () => {
     await User.create({ username: 'test' })
     // User exists for next test!
   })
   ```

3. ❌ **Testing implementation details**
   ```javascript
   // Bad - tests HOW it works, not WHAT it does
   test('should call User.findOne', () => {
     // ... tests internal implementation
   })
   
   // Good - tests behavior
   test('should return user', async () => {
     const user = await getUser(id)
     expect(user).toBeDefined()
   })
   ```

---

## 🎓 Running Tests

### Run all tests
```bash
npm test
```

### Run specific test file
```bash
npm test integration.test.js
```

### Run in watch mode
```bash
npm test -- --watch
```

### Run with coverage
```bash
npm test -- --coverage
```

---

## 🎯 Test Checklist

When writing tests, ask:
- ✅ Is it isolated from other tests?
- ✅ Does it test behavior, not implementation?
- ✅ Does it clean up after itself?
- ✅ Is it readable and well-named?
- ✅ Does it test the happy path?
- ✅ Does it test error cases?
- ✅ Would it catch regressions?

If "yes" to all, you have good tests!

---

## 🚀 Best Practices

1. **AAA Pattern**: Arrange, Act, Assert
   ```javascript
   test('should calculate total', () => {
     // Arrange: Setup
     const price = 10
     const quantity = 2
     
     // Act: Execute
     const total = calculateTotal(price, quantity)
     
     // Assert: Verify
     expect(total).toBe(20)
   })
   ```

2. **Descriptive Names**
   ```javascript
   // Bad
   test('test1', () => {})
   
   // Good
   test('should return 401 when token is invalid', () => {})
   ```

3. **Test Edge Cases**
   ```javascript
   test('should handle empty input', () => {})
   test('should handle null values', () => {})
   test('should handle very large numbers', () => {})
   ```

4. **Keep Tests Fast**
   - Use in-memory database
   - Mock external APIs
   - Avoid real file I/O

---

## 📊 Testing Pyramid

```
         /\
        /  \  E2E Tests (few, slow)
       /----\
      /      \  Integration Tests (some)
     /--------\
    /          \  Unit Tests (many, fast)
   /------------\
```

- **Unit Tests**: Fast, many, test functions
- **Integration Tests**: Medium, some, test APIs
- **E2E Tests**: Slow, few, test full flow

Start with unit tests, add integration tests for critical paths, add E2E for main flows!

