# 📚 Quick Reference: What Goes Where

A one-page cheat sheet for understanding the project structure.

---

## 🗂️ Folder Map

| Folder | Purpose | Key Files | What Goes Here |
|--------|---------|-----------|----------------|
| 📁 **config/** | Configuration | `jwt.config.js` | Settings, secrets, environment variables |
| 📁 **models/** | Database Schemas | `user.js` | Mongoose schemas, data structures |
| 📁 **controllers/** | Request Handlers | `auth.controller.js`, `user.controller.js` | Extract data, call services, return responses |
| 📁 **services/** | Business Logic | `auth.service.js`, `user.service.js` | Complex logic, data processing, orchestrations |
| 📁 **middleware/** | Request Processors | `auth.js`, `errorHandler.js`, `validateSignup.js` | Auth checks, validation, logging, error handling |
| 📁 **routes/** | API Endpoints | `user.js`, `profile.js`, `jwt.js` | URL mapping, HTTP methods, middleware chains |
| 📁 **scripts/** | Utility Tools | `seed_user.js` | Database seeders, migrations, cleanup tasks |
| 📁 **test/** | Tests | `integration.test.js` | Unit tests, integration tests, test utilities |
| 📁 **utils/** | Helpers | (empty) | Pure functions, formatters, validators |
| 📄 **index.js** | App Entry | - | Express setup, middleware, route mounting |

---

## 🎯 What Goes in Each Folder

### ✅ GOOD Examples

**config/**
- JWT secrets
- Database URLs
- Port numbers
- API keys

**models/**
- Mongoose schemas
- Database structure
- Field definitions
- Data validation rules

**controllers/**
- HTTP request handlers
- Response formatting
- Authorization checks
- Calling services

**services/**
- Business logic
- Complex calculations
- Data transformations
- Orchestrating multiple operations

**middleware/**
- Authentication checks
- Input validation
- Error handling
- Request logging

**routes/**
- URL definitions
- HTTP methods (GET/POST/PUT/DELETE)
- Middleware chains
- Controller mapping

**scripts/**
- Database seeders
- Migration scripts
- Data cleanup
- One-time tasks

**test/**
- Unit tests
- Integration tests
- Test utilities
- Test fixtures

**utils/**
- Date formatters
- String helpers
- Validators
- Generic functions

---

### ❌ BAD Examples

**config/** ❌
- Business logic
- Database queries
- HTTP handlers

**models/** ❌
- Business logic
- HTTP handlers
- Complex calculations

**controllers/** ❌
- Database queries
- Business logic
- Complex transformations

**services/** ❌
- HTTP request/response
- Route definitions
- Express imports

**middleware/** ❌
- Business logic
- Database queries
- Complex calculations

**routes/** ❌
- Business logic
- Database queries
- Data transformations

**scripts/** ❌
- Application code
- Route handlers
- Test assertions

**test/** ❌
- Production code
- Seed scripts
- Application setup

**utils/** ❌
- Business logic
- Database queries
- HTTP concerns

---

## 🔄 Request Flow Cheat Sheet

```
Request → Middleware → Route → Controller → Service → Model → Database
                                                                   ↓
Response ← Response ← Response ← Response ← Response ← Data ← Database
```

**Where does logic go?**

| Logic Type | Goes In |
|------------|---------|
| Database queries | Models |
| Business rules | Services |
| HTTP handling | Controllers |
| Validation | Middleware/Services |
| URL mapping | Routes |
| Configuration | Config |

---

## 🎓 Learning Order

1. **Routes** - Start here! Learn how URLs map to handlers
2. **Controllers** - See how requests are handled
3. **Services** - Understand business logic
4. **Models** - Learn database structure
5. **Middleware** - Discover request processors
6. **Tests** - Verify everything works
7. **Scripts** - Automate tasks
8. **Utils** - Create helpers
9. **Config** - Manage settings

---

## 📖 Detailed Guides

Each folder has its own `README.md` with:
- ✅ Purpose explanation
- ✅ Code examples
- ✅ Key concepts
- ✅ Common patterns
- ✅ Best practices
- ✅ Mistakes to avoid

**Read the folder-specific READMEs for deep dives!**

---

## 🚀 Quick Decision Tree

**Ask yourself:**

1. "Does this modify HTTP requests/responses?"
   - YES → Controllers or Middleware

2. "Is this business logic?"
   - YES → Services

3. "Is this database structure?"
   - YES → Models

4. "Is this URL routing?"
   - YES → Routes

5. "Is this reusable pure function?"
   - YES → Utils

6. "Is this configuration?"
   - YES → Config

7. "Is this a standalone script?"
   - YES → Scripts

8. "Is this a test?"
   - YES → Test

---

## 💡 Pro Tips

- **Controllers should be thin** - delegate to services
- **Services should be thick** - most logic goes here
- **Models should be simple** - just data definitions
- **Middleware should be specific** - one job per middleware
- **Routes should map URLs** - no business logic
- **Tests should be isolated** - each test independent
- **Utils should be pure** - no side effects
- **Config should be centralized** - all settings in one place

---

**Need more details? Read the individual folder README.md files!**

