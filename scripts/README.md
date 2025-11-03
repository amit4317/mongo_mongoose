# 📁 `/scripts` - Utility Scripts

## Purpose
**Standalone scripts** that run outside your main application. These are one-time or periodic tasks like seeding the database, running migrations, or cleanup jobs.

---

## 📄 Files in This Folder

### `seed_user.js`
**What it does:**
- Connects to MongoDB
- Creates a test admin user
- Hashes password with bcrypt
- Prevents duplicate creation
- Exits cleanly when done

**Key Learning:**
```javascript
const mongoose = require('mongoose')
const User = require('../models/user')

async function run() {
  await mongoose.connect(MONGO_URI)
  
  const passwordHash = await bcrypt.hash('password', 10)
  const user = new User({ username: 'admin', passwordHash, role: 'admin' })
  await user.save()
  
  console.log('User created')
  process.exit(0)
}

run()
```

**Why in /scripts?**
- Runs independently of the Express app
- Executed via CLI, not HTTP requests
- Useful for setup and maintenance

---

## 🎓 What Can Go Here

### ✅ Good Examples:
- `seed_user.js` - Seed database with initial data
- `seed_products.js` - Add sample products
- `migrate_db.js` - Update schemas
- `cleanup.js` - Remove old data
- `export_data.js` - Backup database
- `import_data.js` - Restore from backup
- `reset_db.js` - Clear all data
- `generate_report.js` - Create reports

### ❌ Bad Examples:
- Application code (belongs in /controllers, /services)
- Route handlers
- Test files (belongs in /test)
- Dependencies of the main app

---

## 🔧 Running Scripts

### Via npm scripts
```json
// package.json
{
  "scripts": {
    "seed:user": "node scripts/seed_user.js",
    "seed:products": "node scripts/seed_products.js",
    "reset:db": "node scripts/reset_db.js"
  }
}
```

Run with:
```bash
npm run seed:user
npm run seed:products
```

### Direct execution
```bash
node scripts/seed_user.js
```

---

## 📝 Common Script Patterns

### 1. **Database Seeder**
```javascript
// scripts/seed_products.js
const mongoose = require('mongoose')
const Product = require('../models/product')

const products = [
  { name: 'Laptop', price: 999.99, stock: 10 },
  { name: 'Mouse', price: 29.99, stock: 50 }
]

async function seed() {
  await mongoose.connect(MONGO_URI)
  
  // Clear existing
  await Product.deleteMany({})
  
  // Insert new
  await Product.insertMany(products)
  
  console.log('Products seeded!')
  process.exit(0)
}

seed().catch(err => {
  console.error(err)
  process.exit(1)
})
```

### 2. **Cleanup Script**
```javascript
// scripts/cleanup.js
const Order = require('../models/order')

async function cleanup() {
  const oneYearAgo = new Date()
  oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1)
  
  const result = await Order.deleteMany({ createdAt: { $lt: oneYearAgo } })
  console.log(`Deleted ${result.deletedCount} old orders`)
  process.exit(0)
}

cleanup()
```

### 3. **Migration Script**
```javascript
// scripts/add_email_to_users.js
const User = require('../models/user')

async function migrate() {
  const users = await User.find({ email: { $exists: false } })
  
  for (const user of users) {
    user.email = user.username + '@example.com'
    await user.save()
  }
  
  console.log(`Updated ${users.length} users`)
  process.exit(0)
}

migrate()
```

### 4. **Export/Import Script**
```javascript
// scripts/export_users.js
const fs = require('fs').promises
const User = require('../models/user')

async function exportUsers() {
  const users = await User.find({})
  const json = JSON.stringify(users, null, 2)
  await fs.writeFile('users_backup.json', json)
  console.log('Users exported!')
  process.exit(0)
}

exportUsers()
```

---

## 🎯 Key Concepts for Learning

### 1. **Independent Execution**
Scripts don't need Express app running:
```javascript
// No need to start server!
node scripts/seed_user.js
```

### 2. **Database Connection**
Scripts must connect to database themselves:
```javascript
const mongoose = require('mongoose')
await mongoose.connect(MONGO_URI)
```

### 3. **Clean Exit**
Always call `process.exit()`:
```javascript
// Success
process.exit(0)

// Error
process.exit(1)
```

### 4. **Error Handling**
Catch and handle errors:
```javascript
async function run() {
  try {
    // ... code
    process.exit(0)
  } catch (err) {
    console.error(err)
    process.exit(1)
  }
}
```

### 5. **Reusable Modules**
Import models/services you need:
```javascript
const User = require('../models/user')
const emailService = require('../services/email.service')
```

---

## 🔗 How This Folder Fits in the Architecture

```
Main App Flow:
├── index.js - Express app
├── routes/ - API endpoints
├── controllers/ - Handle requests
├── services/ - Business logic
└── models/ - Database models

Scripts Flow:
├── scripts/seed_user.js - Standalone script
├── Uses: models/ - Direct model access
└── Can use: services/ - If needed
```

Scripts are **outside the request-response cycle**!

---

## 📚 Node.js/Express Concepts Demonstrated

- **CLI Scripts** - Command line tools
- **Database Seeding** - Initial data
- **Migrations** - Schema updates
- **npm Scripts** - Task automation
- **process.exit()** - Clean termination
- **Module Imports** - Reusing code
- **Async/Await** - Asynchronous operations

---

## ⚠️ Common Mistakes to Avoid

1. ❌ **Forgetting to exit**
   ```javascript
   // Bad - script hangs
   async function seed() {
     await User.create({ name: 'John' })
     console.log('Done')
     // Missing process.exit(0)!
   }
   ```

2. ❌ **Not handling errors**
   ```javascript
   // Bad - crashes silently
   async function seed() {
     await User.create({ name: 'John' })
     process.exit(0)
   }
   
   // Good - handles errors
   async function seed() {
     try {
       await User.create({ name: 'John' })
       process.exit(0)
     } catch (err) {
       console.error(err)
       process.exit(1)
     }
   }
   ```

3. ❌ **Hardcoding data**
   ```javascript
   // Bad
   await mongoose.connect('mongodb://localhost:27017/myapp')
   
   // Good
   const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/myapp'
   await mongoose.connect(MONGO_URI)
   ```

---

## 🎓 Scripts vs Controllers

**Scripts** - CLI execution:
- Run via command line
- No HTTP server needed
- Use for setup/maintenance
- Must connect to DB themselves
- Must call process.exit()

**Controllers** - HTTP requests:
- Run via HTTP request
- Need Express app running
- Use for API endpoints
- DB connection managed by app
- Return HTTP responses

---

## 📋 Common Use Cases

### Development
- Seed test data
- Reset database
- Generate sample users/products

### Testing
- Setup test environment
- Create test fixtures
- Clean up test data

### Production
- Run migrations
- Backup data
- Generate reports
- Data exports

### Maintenance
- Archive old records
- Clean up unused data
- Fix data inconsistencies

---

## 🎯 Script Checklist

When creating a script, ask:
- ✅ Does it run independently?
- ✅ Does it connect to database?
- ✅ Does it call process.exit()?
- ✅ Does it handle errors?
- ✅ Is it in /scripts folder?
- ✅ Does it have clear purpose?

If "yes" to all, you have a good script!

