# 📁 `/controllers` - Request Handlers

## Purpose
Handle **HTTP requests and responses**. Controllers are the bridge between the HTTP layer and business logic. Keep them **thin** - they delegate to services.

---

## 📄 Files in This Folder

### `auth.controller.js`
**What it does:**
- Handles login requests
- Extracts username/password from request body
- Calls `authService.login()` for business logic
- Returns JWT token to client

**Key Learning:**
```javascript
async function login(req, res, next) {
    try {
        const { uname, pass } = req.body          // Extract data
        const { user, token } = await authService.login(uname, pass)  // Delegate
        return res.json({ message: 'Success', user, token })         // Respond
    } catch (err) {
        next(err)  // Pass errors to error handler
    }
}
```

### `user.controller.js`
**What it does:**
- Handles CRUD operations for users
- Signup, list, get by ID, update, delete
- Checks authorization (admin vs self)

**Key Learning:**
- Controllers extract data from `req` and call services
- Authorization checks happen in controllers
- Returns formatted responses
- Errors flow to next(error handler)

---

## 🎓 What Can Go Here

### ✅ Good Examples:
- `auth.controller.js` - Authentication endpoints
- `user.controller.js` - User management
- `product.controller.js` - Product operations
- `order.controller.js` - Order processing
- One controller per domain/resource

### ❌ Bad Examples:
- Business logic (belongs in /services)
- Database queries (belongs in /models)
- Complex data transformations (belongs in /services)
- Route definitions (belongs in /routes)

---

## 🔧 Standard Controller Pattern

### 1. **Extract Data**
```javascript
const { param1, param2 } = req.body    // POST/PUT body
const { id } = req.params              // URL params
const { page, limit } = req.query      // Query strings
const user = req.user                  // From auth middleware
```

### 2. **Call Service**
```javascript
const result = await someService.doSomething(params)
```

### 3. **Return Response**
```javascript
res.status(200).json({ data: result })
```

### 4. **Handle Errors**
```javascript
catch (err) {
    next(err)  // delegate to error handler
}
```

---

## 📝 Example: Full CRUD Controller

```javascript
// controllers/product.controller.js
const productService = require('../services/product.service')

async function create(req, res, next) {
    try {
        const product = await productService.createProduct(req.body)
        return res.status(201).json({ product })
    } catch (err) { next(err) }
}

async function list(req, res, next) {
    try {
        const { category, page, limit } = req.query
        const products = await productService.listProducts({ category, page, limit })
        return res.json({ products })
    } catch (err) { next(err) }
}

async function get(req, res, next) {
    try {
        const { id } = req.params
        const product = await productService.getProductById(id)
        return res.json({ product })
    } catch (err) { next(err) }
}

async function update(req, res, next) {
    try {
        const { id } = req.params
        const product = await productService.updateProduct(id, req.body)
        return res.json({ product })
    } catch (err) { next(err) }
}

async function remove(req, res, next) {
    try {
        const { id } = req.params
        await productService.deleteProduct(id)
        return res.json({ message: 'Product deleted' })
    } catch (err) { next(err) }
}

module.exports = { create, list, get, update, remove }
```

---

## 🎯 Key Concepts for Learning

### 1. **Thin Controllers Rule**
Controllers should be **thin** (minimal logic). Business logic goes in services.

```javascript
// ❌ BAD - controller doing business logic
async function login(req, res) {
    const user = await User.findOne({ username })
    if (!user || !bcrypt.compare(password, user.passwordHash)) {
        return res.status(401).json({ error: 'Invalid' })
    }
    const token = jwt.sign(user)
    res.json({ token })
}

// ✅ GOOD - controller delegating to service
async function login(req, res, next) {
    try {
        const { user, token } = await authService.login(uname, pass)
        return res.json({ user, token })
    } catch (err) { next(err) }
}
```

### 2. **Request Object (`req`)**
Contains all request data:
```javascript
req.body       // POST/PUT data
req.params     // URL parameters (:id)
req.query      // Query strings (?page=1)
req.headers    // HTTP headers
req.user       // Set by auth middleware
```

### 3. **Response Object (`res`)**
Methods to send responses:
```javascript
res.json(data)                    // JSON response
res.status(404).json(data)        // With status code
res.send('text')                  // Plain text
res.redirect('/path')             // Redirect
res.cookie('name', 'value')       // Set cookie
```

### 4. **Error Handling**
Use `next()` to pass errors to centralized handler:
```javascript
try {
    // risky code
} catch (err) {
    next(err)  // goes to errorHandler middleware
}
```

---

## 🔒 Authorization in Controllers

Controllers often check permissions:

```javascript
async function update(req, res, next) {
    try {
        const { id } = req.params
        
        // Only admin or the user themselves can update
        if (req.user.role !== 'admin' && req.user.id !== id) {
            return res.status(403).json({ message: 'Forbidden' })
        }
        
        const user = await userService.updateUser(id, req.body)
        return res.json({ user })
    } catch (err) { next(err) }
}
```

---

## 🔗 How This Folder Fits in the Architecture

```
Request Flow:
1. HTTP request hits route
2. Middleware runs (auth, validation)
3. Route calls CONTROLLER function
4. Controller extracts data from req
5. Controller calls SERVICE for logic
6. Service returns result
7. Controller formats response
8. res.json() sent to client
```

**Controllers DON'T:**
- Query databases directly
- Do complex business logic
- Handle middleware concerns
- Generate tokens/hash passwords

**Controllers DO:**
- Extract request data
- Validate permissions
- Call services
- Format responses
- Handle HTTP concerns

---

## 📚 Node.js/Express Concepts Demonstrated

- **async/await** - Handle promises
- **Error Handling** - Try/catch and next()
- **req/res Objects** - Work with HTTP
- **HTTP Status Codes** - 200, 201, 400, 404, 500
- **Request Data** - body, params, query
- **Middleware** - req.user from auth
- **Module Exports** - Named exports

---

## ⚠️ Common Mistakes to Avoid

1. ❌ **Fat controllers (too much logic)**
   ```javascript
   // Bad - controller doing business logic
   async function createProduct(req, res) {
       const product = new Product(req.body)
       product.price = product.price * 1.1  // logic!
       await product.save()
       await sendEmailToAdmin()  // side effect!
       res.json(product)
   }
   ```
   Move logic to services!

2. ❌ **Skipping error handling**
   ```javascript
   // Bad - errors crash server
   async function get(req, res) {
       const product = await productService.getProduct(id)
       res.json(product)  // what if product doesn't exist?
   }
   ```

3. ❌ **No try/catch**
   ```javascript
   // Bad - unhandled promise rejection
   async function create(req, res) {
       const product = await productService.create(req.body)
       res.json(product)
   }
   
   // Good
   async function create(req, res, next) {
       try {
           const product = await productService.create(req.body)
           res.json(product)
       } catch (err) { next(err) }
   }
   ```

---

## 🎓 Controller vs Service

**Controller** - HTTP layer concerns:
- Extract req.body, req.params
- Check permissions
- Format responses
- Handle HTTP status codes

**Service** - Business logic concerns:
- Create/find/update/delete entities
- Business rules and calculations
- Data transformations
- Call other services

**Model** - Database concerns:
- Schema definitions
- Database queries
- No business logic

