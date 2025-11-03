# 📁 `/routes` - API Route Definitions

## Purpose
**Map URLs to controller functions**. Routes define your API endpoints and which handlers/middleware run for each URL.

---

## 📄 Files in This Folder

### `index.js`
**What it does:**
- Central router that imports all other route files
- Mounts them at specific paths
- Acts as the "route registry"

**Key Learning:**
```javascript
const router = express.Router()
const userRoute = require('./user.js')
const shopRoute = require('./shop')

router.use('/user', userRoute)  // Mount at /user
router.use('/shop', shopRoute)  // Mount at /shop

module.exports = router
```

### `user.js`
**What it does:**
- Defines routes for user operations
- Maps HTTP methods to controllers
- Attaches middleware (auth, validation)

**Key Learning:**
```javascript
router.post('/signup', validateSignup, userController.signup)
router.get('/', requireAuth, userController.list)
router.get('/:id', requireAuth, userController.get)
router.put('/:id', requireAuth, userController.update)
router.delete('/:id', requireAuth, userController.remove)
```

### `profile.js`
**What it does:**
- Protected route showing user profile
- Demonstrates inline route handler
- Uses auth middleware

**Key Learning:**
```javascript
router.get('/', requireAuth, (req, res) => {
    res.json({ name: req.user.username })
})
```

### `jwt.js`
**What it does:**
- Login endpoint for JWT authentication
- POST route with validation
- Delegates to controller

### `json.js`
**What it does:**
- Simple demo route
- Returns JSON from request body

### `shop/index.js`
**What it does:**
- Groups shop-related routes
- Demonstrates nested routing
- Routes to `/shop/product` and `/shop/shop`

---

## 🎓 What Can Go Here

### ✅ Good Examples:
- `user.js` - User routes
- `product.js` - Product routes
- `order.js` - Order routes
- `auth.js` - Authentication routes
- `shop/index.js` - Shop routes (nested)
- One router per domain/resource

### ❌ Bad Examples:
- Business logic (belongs in /services)
- Database queries (belongs in /services/models)
- Complex data processing (belongs in /services)
- Model definitions (belongs in /models)
- Middleware implementation (belongs in /middleware, but can be imported)

---

## 🔧 Express Router

### Creating a Router
```javascript
const express = require('express')
const router = express.Router()
```

### Defining Routes
```javascript
// GET route
router.get('/users', controller.listUsers)

// POST route
router.post('/users', controller.createUser)

// PUT route
router.put('/users/:id', controller.updateUser)

// DELETE route
router.delete('/users/:id', controller.deleteUser)
```

### With Multiple Middleware
```javascript
router.post('/users',
  requireAuth,        // 1. Check authentication
  requireAdmin,       // 2. Check admin role
  validateUser,       // 3. Validate data
  userController.create  // 4. Handle request
)
```

---

## 📝 Route Parameters

### URL Parameters (`:id`)
```javascript
router.get('/users/:id', (req, res) => {
  const id = req.params.id  // Extract :id from URL
  res.json({ id })
})

// GET /users/123 → req.params.id = "123"
```

### Query Strings (`?page=1`)
```javascript
router.get('/users', (req, res) => {
  const page = req.query.page  // Extract ?page=1
  res.json({ page })
})

// GET /users?page=1 → req.query.page = "1"
```

### Request Body (`req.body`)
```javascript
router.post('/users', (req, res) => {
  const data = req.body  // Extract JSON body
  res.json({ data })
})

// POST /users { name: "John" } → req.body = { name: "John" }
```

---

## 🎯 Key Concepts for Learning

### 1. **HTTP Methods**
```javascript
GET    - Read data (fetch users, products)
POST   - Create data (create user, submit form)
PUT    - Update/replace data (update user)
PATCH  - Partial update (update user name only)
DELETE - Remove data (delete user)
```

### 2. **Route Chaining**
```javascript
router.route('/users/:id')
  .get(controller.get)      // GET /users/:id
  .put(controller.update)   // PUT /users/:id
  .delete(controller.remove) // DELETE /users/:id
```

### 3. **Route Order Matters**
```javascript
// Specific routes before generic ones!
router.get('/users/new', controller.showNewForm)  // Must come first
router.get('/users/:id', controller.showUser)     // :id would match "new"

// Wrong order:
router.get('/users/:id', controller.showUser)     // This catches /users/new
router.get('/users/new', controller.showNewForm)  // Never reached!
```

### 4. **Nested Routes**
```javascript
// routes/shop/index.js
const shopRouter = express.Router()
shopRouter.use('/product', productRoutes)
shopRouter.use('/cart', cartRoutes)

// Mounted at /shop in parent router
// Results in: /shop/product, /shop/cart
```

---

## 🔗 How This Folder Fits in the Architecture

```
Request Flow:
1. HTTP request: POST /user/signup
2. index.js mounts /user route
3. user.js has POST /signup defined
4. Middleware runs (validateSignup)
5. Controller function runs (userController.signup)
6. Controller calls service
7. Response sent back
```

---

## 📚 Node.js/Express Concepts Demonstrated

- **Express Router** - Modular routing
- **HTTP Methods** - GET, POST, PUT, DELETE
- **Route Parameters** - :id, :slug
- **Query Strings** - ?page=1&limit=10
- **Request Body** - JSON payload
- **Middleware** - Attach to routes
- **Route Organization** - One file per domain

---

## ⚠️ Common Mistakes to Avoid

1. ❌ **Business logic in routes**
   ```javascript
   // Bad - logic in route
   router.post('/users', (req, res) => {
     const user = new User(req.body)
     await user.save()  // This should be in service!
     res.json(user)
   })
   
   // Good - route delegates to controller
   router.post('/users', userController.create)
   ```

2. ❌ **Wrong route order**
   ```javascript
   // Bad - /users/new won't work
   router.get('/users/:id', handler)  // Catches /users/new
   router.get('/users/new', handler)  // Never reached
   
   // Good - specific before generic
   router.get('/users/new', handler)
   router.get('/users/:id', handler)
   ```

3. ❌ **Missing middleware**
   ```javascript
   // Bad - no auth check
   router.delete('/users/:id', userController.remove)
   
   // Good - protected
   router.delete('/users/:id', requireAuth, userController.remove)
   ```

---

## 🎓 RESTful Routes Example

Standard RESTful API structure:

```javascript
// routes/product.js
const router = express.Router()
const productController = require('../controllers/product.controller')
const requireAuth = require('../middleware/auth')

// GET /products - List all products
router.get('/', productController.list)

// GET /products/:id - Get single product
router.get('/:id', productController.get)

// POST /products - Create product (protected)
router.post('/', requireAuth, productController.create)

// PUT /products/:id - Update product (protected)
router.put('/:id', requireAuth, productController.update)

// DELETE /products/:id - Delete product (protected)
router.delete('/:id', requireAuth, productController.remove)

module.exports = router
```

---

## 📋 Route Checklist

When creating routes, ask:
- ✅ Does it map URL to controller?
- ✅ Are appropriate middleware attached?
- ✅ Is correct HTTP method used?
- ✅ Are route params properly named?
- ✅ No business logic in route file?
- ✅ Properly exported with module.exports?

If "yes" to all, you have good routes!

