# 📁 `/utils` - Utility Functions

## Purpose
**Pure, reusable helper functions** that perform common tasks. These are generic functions not specific to your business domain.

---

## 📄 Files in This Folder

Currently empty, but would contain helper utilities like:
- Date formatters
- String manipulation
- Validation helpers
- Math operations
- Generic transformations

---

## 🎓 What Can Go Here

### ✅ Good Examples:
- `dateHelpers.js` - Format dates, calculate differences
- `stringHelpers.js` - Slugify, truncate, sanitize
- `validators.js` - Email validation, phone validation
- `formaters.js` - Format currency, numbers
- `arrayHelpers.js` - Array utilities
- `random.js` - Generate IDs, tokens
- `constants.js` - App-wide constants

### ❌ Bad Examples:
- Business logic (belongs in /services)
- Database queries (belongs in /services/models)
- HTTP-related code (belongs in /controllers/middleware)
- Configuration (belongs in /config)

---

## 📝 Example Utilities

### Date Helpers
```javascript
// utils/dateHelpers.js
module.exports = {
  formatDate(date) {
    return new Date(date).toLocaleDateString('en-US')
  },
  
  addDays(date, days) {
    const result = new Date(date)
    result.setDate(result.getDate() + days)
    return result
  },
  
  isExpired(date) {
    return new Date(date) < new Date()
  }
}
```

### String Helpers
```javascript
// utils/stringHelpers.js
module.exports = {
  slugify(text) {
    return text
      .toLowerCase()
      .replace(/[^\w]+/g, '-')
      .replace(/^-+|-+$/g, '')
  },
  
  truncate(text, maxLength) {
    if (text.length <= maxLength) return text
    return text.slice(0, maxLength - 3) + '...'
  },
  
  capitalize(text) {
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase()
  }
}
```

### Validators
```javascript
// utils/validators.js
module.exports = {
  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  },
  
  isValidPhone(phone) {
    const phoneRegex = /^\d{10}$/
    return phoneRegex.test(phone.replace(/\D/g, ''))
  },
  
  isStrongPassword(password) {
    return password.length >= 8 
      && /[A-Z]/.test(password)
      && /[a-z]/.test(password)
      && /[0-9]/.test(password)
  }
}
```

### Formatters
```javascript
// utils/formatters.js
module.exports = {
  formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  },
  
  formatNumber(num) {
    return new Intl.NumberFormat('en-US').format(num)
  },
  
  formatPercent(num) {
    return (num * 100).toFixed(2) + '%'
  }
}
```

---

## 🎯 Key Concepts for Learning

### 1. **Pure Functions**
Utils should be **pure functions** - same input always produces same output:

```javascript
// ✅ Good - pure function
function add(a, b) {
  return a + b
}

// ❌ Bad - side effects
let globalCounter = 0
function add(a, b) {
  globalCounter++  // Side effect!
  return a + b
}
```

### 2. **No Dependencies**
Utils shouldn't depend on database, HTTP, or business logic:

```javascript
// ❌ Bad - depends on User model
const User = require('../models/user')

async function getUserFullName(id) {
  const user = await User.findById(id)  // DB dependency!
  return user.firstName + ' ' + user.lastName
}

// ✅ Good - pure function
function formatFullName(firstName, lastName) {
  return firstName + ' ' + lastName
}
```

### 3. **Reusable**
Can be used anywhere in the app:

```javascript
const { slugify } = require('../utils/stringHelpers')

// In controller
const slug = slugify(req.body.title)

// In service
const slug = slugify(product.name)

// In model
schema.pre('save', function() {
  this.slug = slugify(this.name)
})
```

### 4. **Well-Named**
Clear, descriptive function names:

```javascript
// ❌ Bad
function calc(x, y) { }

// ✅ Good
function calculateTotal(price, quantity) { }
```

---

## 🔗 How This Folder Fits in the Architecture

```
Can be used by:
├── Controllers - Format responses
├── Services - Transform data
├── Middleware - Validate input
└── Models - Pre/post hooks
```

Utils are **cross-cutting concerns** - used everywhere!

---

## 📚 Node.js/Express Concepts Demonstrated

- **Pure Functions** - No side effects
- **DRY Principle** - Don't repeat yourself
- **Modularity** - Reusable code
- **Functional Programming** - Immutability
- **Helper Functions** - Common operations

---

## ⚠️ Common Mistakes to Avoid

1. ❌ **Business logic in utils**
   ```javascript
   // Bad - this is business logic
   function calculateDiscount(price, userType) {
     if (userType === 'vip') return price * 0.8
     if (userType === 'member') return price * 0.9
     return price
   }
   
   // Good - this is a utility
   function formatPrice(price) {
     return '$' + price.toFixed(2)
   }
   ```

2. ❌ **Side effects**
   ```javascript
   // Bad - modifies external state
   let count = 0
   function increment() {
     count++
   }
   ```

3. ❌ **Dependencies on models/services**
   ```javascript
   // Bad - circular dependencies possible
   const userService = require('../services/user.service')
   
   function getUserFullName(id) {
     // ...
   }
   ```

---

## 🎓 Utils vs Services

**Utils** - Generic, pure functions:
- No business logic
- No database access
- Reusable across domains
- Pure functions (no side effects)
- Examples: format, validate, transform

**Services** - Business-specific logic:
- Contains business rules
- Accesses database via models
- Domain-specific
- Can have side effects
- Examples: createOrder, calculateTax

---

## 📋 Utility Checklist

When creating a utility, ask:
- ✅ Is it a pure function?
- ✅ Does it have no side effects?
- ✅ Is it reusable?
- ✅ Is it generic (not business-specific)?
- ✅ Can it be used anywhere?
- ✅ No dependencies on models/services?

If "yes" to all, you have a good utility!

---

## 🚀 Best Practices

1. **Single Responsibility**
   Each utility file should have one purpose:
   ```javascript
   // Good - one purpose
   // utils/dateHelpers.js - only date functions
   // utils/stringHelpers.js - only string functions
   ```

2. **Document Well**
   ```javascript
   /**
    * Converts a string to a URL-friendly slug
    * @param {string} text - Input text
    * @returns {string} URL-friendly slug
    * @example slugify('Hello World') => 'hello-world'
    */
   function slugify(text) {
     // ...
   }
   ```

3. **Unit Test**
   ```javascript
   // test/utils/stringHelpers.test.js
   describe('slugify', () => {
     test('should lowercase text', () => {
       expect(slugify('HELLO')).toBe('hello')
     })
     
     test('should replace spaces with dashes', () => {
       expect(slugify('hello world')).toBe('hello-world')
     })
   })
   ```

4. **Keep It Simple**
   Utils should be easy to understand and use.

