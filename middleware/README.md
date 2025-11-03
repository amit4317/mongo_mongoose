# 📁 `/middleware` - Express Middleware

## Purpose
Functions that **run between the HTTP request and response**. Middleware can modify requests, check permissions, validate data, or handle errors.

---

## 📄 Files in This Folder

### `auth.js`
**What it does:**
- Verifies JWT tokens from Authorization header
- Attaches user info to `req.user`
- Blocks unauthenticated requests (401)

**Key Learning:**
```javascript
function requireAuth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1]
  
  if (!token) {
    return res.status(401).json({ message: 'Unauthorized' })
  }
  
  try {
    const payload = jwt.verify(token, JWT_SECRET)
    req.user = payload  // Attach to request
    next()              // Continue to next handler
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' })
  }
}
```

### `errorHandler.js`
**What it does:**
- Catches all errors from controllers/services
- Returns consistent error responses
- Logs errors for debugging

**Key Learning:**
```javascript
function errorHandler(err, req, res, next) {
  console.error(err)
  const status = err.status || 500
  res.status(status).json({ message: err.message })
}
```

**Note:** Error handlers have **4 parameters** (not 3 like other middleware)

### `validateSignup.js`
**What it does:**
- Validates signup data using express-validator
- Checks username and password rules
- Returns validation errors if invalid

**Key Learning:**
```javascript
const validation = [
  body('uname').isString().notEmpty(),
  body('pass').isLength({ min: 6 }),
  (req, res, next) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() })
    }
    next()
  }
]
```

### `validateLogin.js`
**What it does:**
- Validates login credentials
- Ensures username and password are provided
- Similar pattern to validateSignup

---

## 🎓 What Can Go Here

### ✅ Good Examples:
- `auth.js` - Authentication checks
- `errorHandler.js` - Centralized error handling
- `validateSignup.js` - Input validation
- `rateLimit.js` - Rate limiting
- `cors.js` - CORS configuration
- `logger.js` - Request logging
- `upload.js` - File upload handling
- `checkRole.js` - Authorization (admin/user)

### ❌ Bad Examples:
- Business logic (belongs in /services)
- Database queries (belongs in /services/models)
- Controllers (belongs in /controllers)
- Models (belongs in /models)

---

## 🔧 Types of Middleware

### 1. **Request Modifiers**
Add data to `req` object:
```javascript
function attachTimestamp(req, res, next) {
  req.requestTime = Date.now()
  next()
}
```

### 2. **Authentication**
Verify user identity:
```javascript
function requireAuth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1]
  if (!token) return res.status(401).send('Unauthorized')
  
  const user = jwt.verify(token, SECRET)
  req.user = user
  next()
}
```

### 3. **Authorization**
Check permissions:
```javascript
function requireAdmin(req, res, next) {
  if (req.user.role !== 'admin') {
    return res.status(403).send('Forbidden')
  }
  next()
}
```

### 4. **Validation**
Check input data:
```javascript
function validateProduct(req, res, next) {
  if (!req.body.name || !req.body.price) {
    return res.status(400).json({ error: 'Invalid data' })
  }
  next()
}
```

### 5. **Logging**
Record requests:
```javascript
function logger(req, res, next) {
  console.log(`${req.method} ${req.path} - ${Date.now()}`)
  next()
}
```

### 6. **Error Handlers**
Catch errors:
```javascript
function errorHandler(err, req, res, next) {
  console.error(err)
  res.status(500).json({ error: 'Server error' })
}
```

---

## 📝 Middleware Execution Flow

Middleware runs **in the order registered**:

```javascript
// index.js
app.use(express.json())      // 1. Parse JSON bodies
app.use(logger)              // 2. Log requests
app.use('/', routes)         // 3. Routes
app.use(errorHandler)        // 4. Catch errors
```

For a specific route:
```javascript
router.get('/protected', 
  auth,          // 1. Check auth
  requireAdmin,  // 2. Check admin
  getUser        // 3. Handle request
)
```

---

## 🎯 Key Concepts for Learning

### 1. **`next()` Function**
Tells Express to continue to the next middleware:

```javascript
function middleware(req, res, next) {
  // Do something
  next()  // Continue
}

function blocker(req, res, next) {
  // Do something
  return res.status(403).send('Blocked')  // Stop here
  // Don't call next()
}
```

### 2. **Modifying `req` Object**
Add data that later middlewares can use:

```javascript
function attachUser(req, res, next) {
  req.user = { id: 1, name: 'John' }
  next()
}

// Later in route
router.get('/profile', attachUser, (req, res) => {
  res.json(req.user)  // Can access req.user
})
```

### 3. **Error Middleware**
Special middleware with **4 parameters**:

```javascript
function errorHandler(err, req, res, next) {
  // Must have err as first param
  console.error(err)
  res.status(500).send('Error')
}
```

### 4. **Multiple Middleware**
Chain multiple middleware:

```javascript
router.post('/products',
  requireAuth,      // 1. Must be logged in
  requireAdmin,     // 2. Must be admin
  validateProduct,  // 3. Validate data
  createProduct     // 4. Handle request
)
```

---

## 🔗 How This Folder Fits in the Architecture

```
Request Flow:
1. HTTP request arrives
2. APPLY MIDDLEWARE 1 (e.g., parse JSON)
3. APPLY MIDDLEWARE 2 (e.g., auth)
4. APPLY MIDDLEWARE 3 (e.g., validation)
5. Route handler runs
6. If error: APPLY ERROR MIDDLEWARE
7. HTTP response sent
```

**Middleware Order Matters!** Logging should come early, error handler should come last.

---

## 📚 Node.js/Express Concepts Demonstrated

- **Middleware Pattern** - Functions that run between req/res
- **next() Function** - Control flow
- **req/res Modification** - Add data to requests
- **Error Handling** - Centralized error catching
- **Validation** - Input checking
- **Authentication** - User verification
- **Authorization** - Permission checking
- **express-validator** - Input validation library
- **JWT** - Token verification

---

## ⚠️ Common Mistakes to Avoid

1. ❌ **Not calling `next()`**
   ```javascript
   // Bad - request hangs
   function middleware(req, res, next) {
     console.log('middleware')
     // Missing next()!
   }
   ```

2. ❌ **Calling `next()` twice**
   ```javascript
   // Bad - crashes
   function badMiddleware(req, res, next) {
     if (condition) {
       return res.send('early return')
     }
     next()
     next()  // Called twice!
   }
   ```

3. ❌ **Error handler in wrong order**
   ```javascript
   // Bad - error handler catches its own errors
   app.use(errorHandler)
   app.use('/', routes)
   
   // Good - error handler last
   app.use('/', routes)
   app.use(errorHandler)
   ```

4. ❌ **Putting business logic in middleware**
   ```javascript
   // Bad - middleware should delegate
   function createUser(req, res, next) {
     const user = new User(req.body)
     await user.save()  // This is service work!
     next()
   }
   ```

---

## 🎓 Middleware vs Controller

**Middleware** - Pre/Post processing:
- Runs BEFORE controller
- Modifies req/res
- Can stop request flow
- Reusable across routes
- Specific purpose

**Controller** - Main request handler:
- Business endpoint logic
- Calls services
- Returns final response
- One per route

---

## 📋 Creating Custom Middleware

### Example: Role-based Access
```javascript
// middleware/requireRole.js
function requireRole(allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Forbidden' })
    }
    next()
  }
}

// Usage
router.get('/admin', requireRole(['admin', 'superadmin']), handler)
```

### Example: Request Logger
```javascript
// middleware/logger.js
function logger(req, res, next) {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`)
  next()
}
```

### Example: Rate Limiter
```javascript
// middleware/rateLimit.js
const requests = {}

function rateLimit(max = 100) {
  return (req, res, next) => {
    const key = req.ip
    requests[key] = (requests[key] || 0) + 1
    
    if (requests[key] > max) {
      return res.status(429).send('Too many requests')
    }
    
    next()
  }
}
```

---

## 🎯 Middleware Checklist

When creating middleware, ask:
- ✅ Does it modify req/res?
- ✅ Does it have specific purpose?
- ✅ Is it reusable across routes?
- ✅ Does it call `next()` appropriately?
- ✅ Is it simple (no complex logic)?
- ✅ No business logic?

If "yes" to all, you have good middleware!

