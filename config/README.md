# 📁 `/config` - Configuration Files

## Purpose
Centralize **all configuration settings** in one place. Makes it easy to manage different environments (dev, staging, production) and never commit secrets to git.

---

## 📄 Files in This Folder

### `jwt.config.js`
**What it does:**
- Exports JWT secret key and expiration time
- Used for generating and verifying authentication tokens

**Key Learning:**
```javascript
// In production, use environment variables!
const JWT_SECRET = process.env.JWT_SECRET || "dev-secret-key"
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1h'
```

**Why separate?**
- Change settings without touching business logic
- Different secrets for each environment
- Easy to rotate secrets when compromised

---

## 🎓 What Can Go Here

### ✅ Good Examples:
- `jwt.config.js` - JWT settings
- `database.config.js` - MongoDB connection strings
- `app.config.js` - Port, base URL, app name
- `email.config.js` - SMTP credentials
- `redis.config.js` - Redis connection
- `aws.config.js` - S3 credentials
- `cors.config.js` - Allowed origins

### ❌ Bad Examples:
- Business logic code
- Route handlers
- Database queries
- Middleware functions

---

## 🔐 Security Best Practices

### DO ✅
```javascript
// Use environment variables
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret'
```

### DON'T ❌
```javascript
// NEVER hardcode secrets in production!
const JWT_SECRET = "my-secret-key" // ← Don't do this!
```

**Always use `.env` files** and add `.env` to `.gitignore`!

---

## 📝 Example: Adding New Configuration

```javascript
// config/email.config.js
module.exports = {
  smtpHost: process.env.SMTP_HOST || 'smtp.gmail.com',
  smtpPort: process.env.SMTP_PORT || 587,
  smtpUser: process.env.SMTP_USER,
  smtpPass: process.env.SMTP_PASS
}
```

Then import where needed:
```javascript
const emailConfig = require('../config/email.config')
```

---

## 🎯 Key Concepts for Learning

### 1. **Separation of Concerns**
Configuration is separate from logic. Change settings without breaking code.

### 2. **Environment Variables**
Use `process.env` for environment-specific values.

### 3. **DRY Principle**
Define settings once, import everywhere.

### 4. **Default Values**
Provide fallback values for development.

### 5. **Centralization**
All config in one place = easier to manage.

---

## 🔗 How This Folder Fits in the Architecture

```
Request Flow:
1. App starts (index.js)
2. Configs loaded from /config
3. Middleware uses config (e.g., JWT_SECRET)
4. Services use config (e.g., DB connection)
5. App runs with those settings
```

---

## 📚 Node.js/Express Concepts Demonstrated

- **Module Exports** - How to export from a file
- **Process.env** - Access environment variables
- **Configuration Pattern** - Industry standard for apps
- **Security** - Keep secrets out of code

