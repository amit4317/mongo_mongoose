# Node.js + Express + MongoDB Architecture Guide

This project demonstrates **professional Node.js/Express development patterns** with MongoDB using Mongoose. It teaches how to structure a real-world application with proper separation of concerns.

---

## 📁 Project Structure Overview

```
mongo_mongoose/
├── config/           # Configuration files
├── controllers/      # Request handlers (thin layer)
├── services/         # Business logic (thick layer)
├── models/           # Database models (Mongoose schemas)
├── middleware/       # Express middleware functions
├── routes/           # API route definitions
├── scripts/          # Utility scripts (seeders, migrations)
├── test/             # Test files
├── utils/            # Helper utilities
├── index.js          # Application entry point
└── package.json      # Dependencies and scripts
```

---

## 🎯 Why This Structure?

This is a **layered architecture** (also called **MVC-like** or **Controller-Service-Repository**). Each layer has a specific responsibility, making code:
- ✅ **Maintainable** - Easy to find and fix bugs
- ✅ **Testable** - Test each layer independently
- ✅ **Scalable** - Add features without breaking existing code
- ✅ **Readable** - Clear separation of concerns

---

## 📖 Folder-by-Folder Breakdown

### `/config` - Configuration Files
**Purpose:** Centralize all configuration in one place

**What can go here:**
- `jwt.config.js` - JWT secret keys, expiration times
- `database.config.js` - MongoDB connection strings
- `app.config.js` - App-wide settings (port, environment)
- `email.config.js` - Email service credentials

**Key Concept:** Always use environment variables in production! Never commit secrets to git.

```javascript
// Example: config/jwt.config.js
const JWT_SECRET = process.env.JWT_SECRET || "dev-secret"
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1h'
```

**Why separate config?** Makes it easy to have different settings for dev/staging/production.

---

### `/models` - Database Models
**Purpose:** Define data structures using Mongoose schemas

**What goes here:**
- One file per database collection/table
- Schema definitions (fields, validation, relationships)
- Virtual properties and instance methods (optional)

**Key Concepts:**
- **Schema** - Blueprint for a document
- **Model** - Constructor that creates documents
- **Document** - Instance of a model

```javascript
// Example: models/user.js
const userSchema = new mongoose.Schema({
  username: { type: String, unique: true, required: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['user', 'admin'], default: 'user' }
}, { timestamps: true }) // automatically adds createdAt, updatedAt

module.exports = mongoose.model('User', userSchema)
```

**Why Mongoose?** Provides schema validation, query building, and connection management for MongoDB.

---

### `/controllers` - Request Handlers (Thin Layer)
**Purpose:** Handle HTTP requests and responses

**What goes here:**
- Extract data from `req` (body, params, query)
- Call service functions for business logic
- Return responses via `res`
- Handle errors by calling `next(err)`

**Key Concepts:**
- Controllers should be **thin** (mostly delegation)
- No business logic here - that's in `/services`
- Use `async/await` for database operations

```javascript
// Example: controllers/auth.controller.js
async function login(req, res, next) {
    try {
        const { uname, pass } = req.body
        const { user, token } = await authService.login(uname, pass)
        return res.json({ message: 'Logged in successfully', user, token })
    } catch (err) {
        next(err) // delegate to error handler
    }
}
```

**Why separate controllers?** Keeps routes clean and testable.

---

### `/services` - Business Logic (Thick Layer)
**Purpose:** Contains all business rules and data processing

**What goes here:**
- Complex business logic
- Database queries via models
- External API calls
- Data transformations
- Authentication/authorization logic

**Key Concepts:**
- Services are **framework-agnostic** (could work with Fastify, Koa, etc.)
- Controllers call services, services call models
- This is where you write the most code

```javascript
// Example: services/auth.service.js
async function login(username, password) {
    const user = await validateCredentials(username, password)
    if (!user) {
        const err = new Error('Invalid username or password')
        err.status = 401
        throw err
    }
    const token = generateToken({ id: user.id, username: user.username })
    return { user, token }
}
```

**Why separate services?** Makes business logic reusable and testable without HTTP concerns.

---

### `/middleware` - Express Middleware
**Purpose:** Process requests/responses in the middle of the request cycle

**What goes here:**
- Authentication/authorization checks
- Request validation
- Logging
- Error handling
- Rate limiting
- Data transformation

**Key Concepts:**
- Middleware runs **between** the request and response
- Each middleware can modify `req`/`res` or call `next()`
- Order matters! Middleware executes in the order registered

```javascript
// Example: middleware/auth.js
function requireAuth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1]
  if (!token) return res.status(401).json({ message: 'Unauthorized' })
  
  try {
    const payload = jwt.verify(token, JWT_SECRET)
    req.user = payload  // attach user to request
    next()              // continue to next middleware
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' })
  }
}
```

**Types of Middleware:**
- **Application-level** - Runs for all routes (registered in `index.js`)
- **Router-level** - Runs for specific routes (registered in route files)
- **Error handlers** - Special middleware with 4 parameters `(err, req, res, next)`

---

### `/routes` - API Route Definitions
**Purpose:** Map URLs to controller functions

**What goes here:**
- Define HTTP method (GET, POST, PUT, DELETE)
- Attach middleware (auth, validation)
- Connect URLs to controllers
- Can be nested (e.g., `/shop/product`)

**Key Concepts:**
- Use `express.Router()` to create modular routes
- Chain middleware: `router.get('/path', middleware1, middleware2, controller)`
- Group related routes together

```javascript
// Example: routes/user.js
router.post('/signup', validateSignup, userController.signup)
router.get('/', requireAuth, userController.list)
router.get('/:id', requireAuth, userController.get)
router.put('/:id', requireAuth, userController.update)
```

**Route Parameters:**
- `/users/:id` - `req.params.id` contains the value
- `/users?page=1` - `req.query.page` contains "1"

---

### `/scripts` - Utility Scripts
**Purpose:** One-time or periodic tasks outside the main app

**What goes here:**
- Database seeders (populate initial data)
- Migration scripts (update schemas)
- Cleanup tasks
- Data import/export scripts

**Key Concept:** These run independently, usually via `npm run` scripts

```javascript
// Example: scripts/seed_user.js
// Run with: npm run seed:user
const User = require('../models/user')
const bcrypt = require('bcryptjs')

async function run() {
  await mongoose.connect(MONGO_URI)
  const passwordHash = await bcrypt.hash('password', 10)
  await User.create({ username: 'admin', passwordHash, role: 'admin' })
  process.exit(0)
}
run()
```

---

### `/test` - Test Files
**Purpose:** Automated tests to verify your code works

**What goes here:**
- Unit tests (test individual functions)
- Integration tests (test API endpoints)
- End-to-end tests (test full user flows)

**Key Concepts:**
- **Supertest** - Test Express apps without starting a server
- **Jest** - Test runner and assertion library
- **mongodb-memory-server** - In-memory MongoDB for testing

```javascript
// Example: test/integration.test.js
test('POST /jwt should return token', async () => {
  const res = await request(app)
    .post('/jwt')
    .send({ uname: 'admin', pass: 'password' })
    .expect(200)
  
  expect(res.body).toHaveProperty('token')
})
```

**Why test?** Catch bugs early, document expected behavior, enable refactoring with confidence.

---

### `/utils` - Helper Utilities
**Purpose:** Reusable pure functions

**What goes here:**
- Date formatters
- Text utilities (slugify, truncate)
- Validation helpers
- API clients
- Generic math/string functions

**Key Concept:** Pure functions (no side effects, same input = same output)

---

### `index.js` - Application Entry Point
**Purpose:** Bootstrap the Express app

**What goes here:**
- Import Express and create app instance
- Configure middleware (JSON parser, CORS, etc.)
- Mount routes
- Set up error handler
- Start server or export app for testing

**Key Concepts:**
- `app.use()` - Mount middleware or routers
- Order matters - middleware executes top to bottom
- Error handler must be last
- Export app for testing without starting server

```javascript
const app = express()
app.use(express.json())        // Parse JSON bodies
app.use('/', routes)           // Mount all routes
app.use(errorHandler)          // Catch all errors

// Only start server when run directly (not when imported for tests)
if (require.main === module) {
  app.listen(3333, () => console.log('Listening on port 3333'))
}

module.exports = app  // Export for testing
```

---

### `package.json` - Dependencies and Scripts
**Purpose:** Declare dependencies and npm commands

**Key sections:**
- `dependencies` - Libraries needed in production
- `devDependencies` - Tools only needed for development
- `scripts` - Custom npm commands

```json
{
  "scripts": {
    "start": "node index.js",
    "test": "jest",
    "seed:user": "node scripts/seed_user.js"
  }
}
```

---

## 🔄 Request Flow

Here's how a typical request flows through the app:

```
1. Client sends: POST /user/signup { uname: "john", pass: "secret123" }
   ↓
2. index.js: parses JSON body (express.json middleware)
   ↓
3. routes/index.js: routes to /user path
   ↓
4. routes/user.js: matches POST /signup → calls validateSignup middleware
   ↓
5. middleware/validateSignup.js: validates body, calls next() or returns error
   ↓
6. controllers/user.controller.js: extracts req.body, calls userService.signup()
   ↓
7. services/user.service.js: business logic (check if user exists, hash password)
   ↓
8. models/user.js: saves to database via Mongoose
   ↓
9. service returns data → controller returns res.json() → client receives response
```

If any step throws an error, it's caught by the **error handler** in `middleware/errorHandler.js`.

---

## 🎓 Key Node.js/Express Concepts Demonstrated

### 1. **Middlewares**
Functions that run between request and response. Modify `req`/`res` or call `next()`.

### 2. **Route Parameters**
`:id` in URLs becomes `req.params.id`. Query strings become `req.query`.

### 3. **Async/Await**
Handle asynchronous operations (database, APIs) without callback hell.

### 4. **Error Handling**
Centralized error handler catches all errors and returns consistent responses.

### 5. **Modular Routing**
Break routes into separate files using `express.Router()`.

### 6. **Schema Validation**
Validate data before it reaches your database using Mongoose schemas.

### 7. **Authentication**
Use JWT tokens to identify users across requests.

### 8. **Password Hashing**
Never store plain passwords. Use `bcrypt` to hash passwords.

### 9. **Environment Variables**
Store secrets in `.env` files, never commit them to git.

### 10. **Testing**
Write tests to verify your API works correctly.

---

## 📚 Common Patterns

### Authentication Pattern
```javascript
router.get('/protected', requireAuth, controller.handler)
```
Only authenticated users can access this route.

### Validation Pattern
```javascript
router.post('/create', validateData, controller.create)
```
Validate input before processing.

### Error Handling Pattern
```javascript
try {
  const result = await service.doSomething()
  res.json(result)
} catch (err) {
  next(err)  // delegate to error handler
}
```

### Service Pattern
```javascript
// Controller is thin
const result = await service.getUser(userId)
res.json(result)

// Service is thick
async function getUser(userId) {
  const user = await User.findById(userId)
  if (!user) throw new Error('User not found')
  return user
}
```

---

## 🚀 Running This Project

```bash
# Install dependencies
npm install

# Seed database with test user
npm run seed:user

# Start server
npm start

# Run tests
npm test
```

---

## 📝 Best Practices Shown

✅ **Separation of Concerns** - Each folder has one job  
✅ **DRY (Don't Repeat Yourself)** - Reusable middleware and services  
✅ **Error Handling** - Centralized error handler  
✅ **Security** - Password hashing, JWT tokens  
✅ **Validation** - Validate all user input  
✅ **Testing** - Integration tests with in-memory database  
✅ **Modularity** - Features organized by folder  
✅ **Configuration** - Centralized config files  

---

## 🔮 Next Steps

After understanding this structure, you can:
- Add more features (e.g., products, orders, reviews)
- Implement role-based access control
- Add file uploads
- Integrate with third-party APIs
- Deploy to production (Heroku, AWS, etc.)
- Add frontend (React, Vue, etc.)

---

## 📖 Further Reading

- [Express.js Official Docs](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
- [JWT Authentication Guide](https://jwt.io/introduction)

