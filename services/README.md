# 📁 `/services` - Business Logic Layer

## Purpose
Contains **all business logic** and complex operations. Services are the "brain" of your application - they orchestrate models, external APIs, and data processing.

---

## 📄 Files in This Folder

### `auth.service.js`
**What it does:**
- Validates user credentials against database
- Generates JWT tokens
- Hashes passwords with bcrypt
- Fallback to in-memory admin for development

**Key Learning:**
```javascript
async function login(username, password) {
    // Business logic here
    const user = await validateCredentials(username, password)
    if (!user) {
        const err = new Error('Invalid credentials')
        err.status = 401
        throw err
    }
    
    const token = generateToken({ id: user.id, username: user.username })
    return { user, token }
}
```

**Why Services?**
- Business logic is reusable (not tied to HTTP)
- Testable without starting a server
- Can be used by scheduled jobs, CLI tools, etc.

### `user.service.js`
**What it does:**
- CRUD operations for users
- Password hashing before save
- Exclude sensitive fields when returning
- Handle unique constraints

**Key Learning:**
- Services call models (not controllers)
- Handle data transformations
- Throw errors with appropriate status codes
- Can call other services

---

## 🎓 What Can Go Here

### ✅ Good Examples:
- `auth.service.js` - Authentication logic
- `user.service.js` - User operations
- `product.service.js` - Product management
- `order.service.js` - Order processing
- `email.service.js` - Email sending
- `payment.service.js` - Payment processing
- `analytics.service.js` - Data analysis

### ❌ Bad Examples:
- HTTP concerns (req/res)
- Route definitions
- Direct database queries (use models)
- UI rendering

---

## 🔧 Service Patterns

### 1. **CRUD Service**
```javascript
// Standard operations for a resource
async function createUser(data) { /* ... */ }
async function getUserById(id) { /* ... */ }
async function listUsers() { /* ... */ }
async function updateUser(id, data) { /* ... */ }
async function deleteUser(id) { /* ... */ }
```

### 2. **Complex Business Logic**
```javascript
async function processOrder(orderData) {
    // Multiple steps
    const user = await validateUser(orderData.userId)
    const products = await validateProducts(orderData.items)
    const total = calculateTotal(products)
    const tax = applyTax(total, user.location)
    const order = await createOrder({ ...orderData, total, tax })
    await sendOrderConfirmation(user, order)
    await updateInventory(products)
    return order
}
```

### 3. **Service Calling Service**
```javascript
// services/order.service.js
async function cancelOrder(orderId) {
    const order = await Order.findById(orderId)
    await refundService.processRefund(order.amount)
    await inventoryService.restoreStock(order.items)
    await notificationService.notifyUser(order.userId, 'Order cancelled')
    return order
}
```

---

## 📝 Example: Complete Service

```javascript
// services/product.service.js
const Product = require('../models/product')
const inventoryService = require('./inventory.service')

async function createProduct({ name, price, category, stock }) {
    // Validation
    if (!name || price <= 0) {
        const err = new Error('Invalid product data')
        err.status = 400
        throw err
    }
    
    // Check if exists
    const existing = await Product.findOne({ name }).exec()
    if (existing) {
        const err = new Error('Product already exists')
        err.status = 409
        throw err
    }
    
    // Business logic
    const finalPrice = applyCategoryDiscount(price, category)
    
    // Create
    const product = new Product({ name, price: finalPrice, category, stock })
    await product.save()
    
    // Side effects
    await inventoryService.initializeStock(product._id, stock)
    
    return product
}

async function applyCategoryDiscount(price, category) {
    const discounts = { electronics: 0.1, clearance: 0.5, sale: 0.2 }
    return price * (1 - (discounts[category] || 0))
}

async function getProductById(id) {
    const product = await Product.findById(id).exec()
    if (!product) {
        const err = new Error('Product not found')
        err.status = 404
        throw err
    }
    return product
}

module.exports = { createProduct, getProductById }
```

---

## 🎯 Key Concepts for Learning

### 1. **Services are Framework-Agnostic**
Services don't import Express. They're pure JavaScript functions. You could use them with:
- Express
- Fastify
- Koa
- AWS Lambda
- CLI scripts
- Scheduled jobs

```javascript
// ✅ Good - no Express dependencies
async function createUser(data) {
    const user = await User.create(data)
    return user
}

// ❌ Bad - tied to Express
async function createUser(req, res) {
    const user = await User.create(req.body)
    res.json(user)
}
```

### 2. **Throw Errors with Status Codes**
Services throw errors that controllers catch:
```javascript
async function getUser(id) {
    const user = await User.findById(id)
    if (!user) {
        const err = new Error('User not found')
        err.status = 404  // Tell error handler what status to use
        throw err
    }
    return user
}
```

### 3. **Transform Data**
Services often transform data:
```javascript
async function listUsers() {
    const users = await User.find()
    // Remove sensitive fields before returning
    return users.map(u => ({
        id: u._id,
        username: u.username,
        role: u.role,
        // passwordHash excluded
    }))
}
```

### 4. **Handle Complex Operations**
Services orchestrate multiple operations:
```javascript
async function transferMoney(fromAccount, toAccount, amount) {
    await validateAccountsExist(fromAccount, toAccount)
    await checkSufficientFunds(fromAccount, amount)
    await deductFrom(fromAccount, amount)
    await addTo(toAccount, amount)
    await logTransaction(fromAccount, toAccount, amount)
    return { success: true }
}
```

---

## 🔗 How This Folder Fits in the Architecture

```
Request Flow:
1. Controller receives HTTP request
2. Controller calls SERVICE
3. Service does business logic
4. Service calls MODEL for database
5. Model returns data
6. Service processes/transforms data
7. Service returns to controller
8. Controller sends HTTP response
```

**Services are the THICK layer** - most of your code goes here!

---

## 📚 Node.js/Express Concepts Demonstrated

- **async/await** - Handle promises
- **Error Handling** - Throw custom errors
- **Business Logic** - Core application rules
- **Data Transformation** - Process data
- **Service Orchestration** - Call multiple services
- **Pure Functions** - Framework-independent
- **Separation of Concerns** - HTTP vs logic

---

## ⚠️ Common Mistakes to Avoid

1. ❌ **Services with HTTP concerns**
   ```javascript
   // Bad
   async function getUser(req, res) {
       const user = await User.findById(req.params.id)
       res.json(user)
   }
   ```

2. ❌ **Controllers doing business logic**
   ```javascript
   // Bad - logic in controller
   async function createProduct(req, res) {
       const product = new Product(req.body)
       product.price = product.price * 1.1  // logic!
       await product.save()
       res.json(product)
   }
   
   // Good - logic in service
   async function createProduct(data) {
       const product = new Product(data)
       product.price = applyDiscount(product.price)
       await product.save()
       return product
   }
   ```

3. ❌ **Services accessing req/res**
   ```javascript
   // Bad
   async function getData() {
       const data = req.body  // Where did req come from?!
   }
   
   // Good
   async function getData(requestData) {
       // ...
   }
   ```

---

## 🎓 Service vs Controller vs Model

**Controller** - HTTP layer:
- Handles req/res
- Routes to services
- Returns HTTP responses

**Service** - Business logic:
- Contains your app's "brain"
- Orchestrates models
- Handles complex operations
- Framework-independent

**Model** - Data layer:
- Database operations
- Schema definitions
- Simple CRUD queries

---

## 📋 Service Checklist

When creating a service, ask:
- ✅ Does it contain business logic?
- ✅ Is it reusable (not tied to HTTP)?
- ✅ Does it throw errors appropriately?
- ✅ Does it call models (not query directly)?
- ✅ Is it testable in isolation?
- ✅ No req/res objects?
- ✅ No Express dependencies?

If you answered "yes" to all, you have a good service!

