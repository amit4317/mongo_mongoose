# 📁 `/models` - Database Models

## Purpose
Define **data structures and schemas** for your database using Mongoose. This is where you describe what your data looks like.

---

## 📄 Files in This Folder

### `user.js`
**What it does:**
- Defines the User schema (username, passwordHash, role)
- Creates a Mongoose model for interacting with MongoDB

**Key Learning:**
```javascript
const userSchema = new mongoose.Schema({
  username: { type: String, unique: true, required: true },
  passwordHash: { type: String, required: true },
  role: { type: String, default: 'user' }
}, { timestamps: true }) // adds createdAt, updatedAt

module.exports = mongoose.model('User', userSchema)
```

**Why Mongoose?**
- Schema validation (enforces data structure)
- Type casting (converts "123" → 123)
- Query building (easier than raw MongoDB)
- Middleware hooks (pre-save, post-save, etc.)

---

## 🎓 What Can Go Here

### ✅ Good Examples:
- `user.js` - User model
- `product.js` - Product model
- `order.js` - Order model
- `comment.js` - Comment model
- One model per file, named after the entity

### ❌ Bad Examples:
- Business logic
- API routes
- Controllers
- Services
- Multiple models in one file

---

## 🔧 Common Model Features

### 1. **Schema Definition**
```javascript
const schema = new mongoose.Schema({
  // Fields here
})
```

### 2. **Field Types**
```javascript
{
  name: String,
  age: Number,
  isActive: Boolean,
  tags: [String],          // Array of strings
  address: {
    street: String,        // Nested object
    city: String
  },
  createdAt: Date         // Date type
}
```

### 3. **Field Options**
```javascript
{
  email: { 
    type: String, 
    required: true,          // Can't be null
    unique: true,            // No duplicates
    lowercase: true,         // Auto-convert
    match: /email-regex/     // Custom validation
  },
  views: { 
    type: Number, 
    default: 0               // Auto-set value
  }
}
```

### 4. **Virtual Fields** (computed properties)
```javascript
schema.virtual('fullName').get(function() {
  return this.firstName + ' ' + this.lastName
})
```

### 5. **Instance Methods** (actions on documents)
```javascript
schema.methods.comparePassword = async function(password) {
  return bcrypt.compare(password, this.passwordHash)
}
```

### 6. **Static Methods** (actions on the model)
```javascript
schema.statics.findByEmail = function(email) {
  return this.findOne({ email })
}
```

---

## 📝 Example: Creating a Product Model

```javascript
// models/product.js
const mongoose = require('mongoose')

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0 },
  description: String,
  category: { type: String, enum: ['electronics', 'clothing', 'food'] },
  stock: { type: Number, default: 0, min: 0 },
  tags: [String],
  createdAt: { type: Date, default: Date.now }
}, { timestamps: true })

// Index for faster searches
productSchema.index({ name: 1, category: 1 })

module.exports = mongoose.model('Product', productSchema)
```

---

## 🎯 Key Concepts for Learning

### 1. **Schema vs Model vs Document**
- **Schema** - Blueprint (definition)
- **Model** - Constructor (creates documents)
- **Document** - Instance (actual data)

```javascript
// Schema: the definition
const userSchema = new mongoose.Schema({ name: String })

// Model: the constructor
const User = mongoose.model('User', userSchema)

// Document: an instance
const user = new User({ name: 'John' })  // creates a document
await user.save()  // saves to database
```

### 2. **Validation**
Mongoose validates before saving:
- Required fields
- Type checking
- Custom validators
- Enum values

### 3. **Querying**
Models provide methods to find/update/delete:
```javascript
User.findById(id)
User.findOne({ username })
User.find({ role: 'admin' })
User.updateOne({ _id }, { $set: { active: true } })
User.deleteOne({ _id })
```

### 4. **Timestamps**
`{ timestamps: true }` adds:
- `createdAt` - when document created
- `updatedAt` - when last modified

---

## 🔗 How This Folder Fits in the Architecture

```
Request Flow:
1. Client sends request
2. Controller extracts data
3. Service calls MODEL methods
4. Model queries database via Mongoose
5. MongoDB returns data
6. Model returns to service
7. Service returns to controller
8. Controller sends response
```

**Models are ONLY called by Services**, never by Controllers directly!

---

## 📚 Node.js/Express Concepts Demonstrated

- **Schema Definition** - Structure your data
- **Data Validation** - Catch bad data early
- **ORM/ODM** - Object-relational/document mapping
- **Mongoose** - MongoDB driver for Node.js
- **Module Exports** - Reusable models

---

## 🎓 Common Patterns

### Create a Document
```javascript
const user = new User({ username: 'john', passwordHash: hash })
await user.save()
```

### Find Documents
```javascript
const users = await User.find({ role: 'admin' })
const user = await User.findById(userId)
```

### Update a Document
```javascript
await User.findByIdAndUpdate(id, { username: 'newName' }, { new: true })
```

### Delete a Document
```javascript
await User.findByIdAndDelete(id)
```

---

## ⚠️ Common Mistakes to Avoid

1. ❌ **Putting business logic in models**
   ```javascript
   // Bad - logic in model
   schema.methods.sendEmail = async function() { /* email logic */ }
   
   // Good - move to service
   await emailService.sendWelcomeEmail(user)
   ```

2. ❌ **Putting route handlers in models**
   ```javascript
   // Bad
   User.getAPI = (req, res) => res.json(user)
   
   // Good - put in controllers
   ```

3. ❌ **Querying from controllers**
   ```javascript
   // Bad - controller doing DB work
   async function getUser(req, res) {
     const user = await User.findById(req.params.id)
   }
   
   // Good - service handles DB
   async function getUser(req, res) {
     const user = await userService.getUserById(req.params.id)
   }
   ```

