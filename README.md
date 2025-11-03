# Node.js + Express + MongoDB Learning Project

A professional Node.js/Express application demonstrating best practices, proper architecture, and MongoDB integration with Mongoose.

## 🎯 Learning Objectives

This project teaches:
- **Layered Architecture** (Controller-Service-Repository pattern)
- **Express.js** routing, middleware, and error handling
- **MongoDB + Mongoose** schema design and queries
- **JWT Authentication** and authorization
- **RESTful API** design
- **Testing** with Jest and Supertest
- **Professional Project Structure**

---

## 📁 Project Structure

```
mongo_mongoose/
├── config/          # Configuration files
├── controllers/     # Request handlers (thin layer)
├── services/        # Business logic (thick layer)
├── models/          # Database models (Mongoose schemas)
├── middleware/      # Express middleware (auth, validation, etc.)
├── routes/          # API route definitions
├── scripts/         # Utility scripts (seeders, migrations)
├── test/            # Automated tests
├── utils/           # Helper utilities
├── index.js         # Application entry point
└── package.json     # Dependencies and scripts
```

**📖 See each folder's README.md for detailed explanations!**

---

## 🚀 Quick Start

### Prerequisites
- Node.js 14+
- MongoDB (local or Atlas)

### Installation

```bash
# Install dependencies
npm install

# Create .env file (optional)
echo "MONGO_URI=mongodb://localhost:27017/mongo_mongoose_demo" > .env
echo "JWT_SECRET=your-secret-key-here" >> .env
```

### Running the Application

```bash
# Start the server
npm start

# Server runs on http://localhost:3333
```

### Seeding the Database

```bash
# Create a test admin user
npm run seed:user

# Login credentials:
# Username: admin
# Password: password
```

### Running Tests

```bash
# Run all tests
npm test

# Run with coverage
npm test -- --coverage
```

---

## 📚 API Endpoints

### Authentication
```
POST /jwt
Body: { uname: "admin", pass: "password" }
Response: { token, user }
```

### Users (Protected)
```
POST   /user/signup     # Create new user
GET    /user            # List all users (admin only)
GET    /user/:id        # Get user by ID
PUT    /user/:id        # Update user
DELETE /user/:id        # Delete user
```

### Profile (Protected)
```
GET /profile
Headers: Authorization: Bearer <token>
Response: { name, age, gender, city }
```

### Demo Routes
```
POST /json              # Echo JSON body
GET  /shop              # Get shop info
GET  /shop/product      # Get product info
```

---

## 🏗️ Architecture Overview

### Request Flow

```
1. HTTP Request → index.js
2. Middleware (JSON parser, CORS, etc.)
3. Router → routes/index.js
4. Specific Route → routes/user.js
5. Middleware (auth, validation)
6. Controller → controllers/user.controller.js
7. Service → services/user.service.js
8. Model → models/user.js
9. MongoDB Database
10. Response ← Response ← Response ← Response
```

### Layer Responsibilities

- **Controllers**: Extract request data, call services, return responses
- **Services**: Business logic, orchestrate models, transform data
- **Models**: Database schema, queries, validation
- **Middleware**: Auth, validation, logging, error handling
- **Routes**: URL mapping, HTTP methods, middleware attachment

**Read individual folder READMEs for detailed explanations!**

---

## 🔑 Key Concepts Demonstrated

### 1. Layered Architecture
Separation of concerns - each layer has one job.

### 2. Express Middleware
Functions that run between request and response.

### 3. JWT Authentication
Token-based authentication without sessions.

### 4. Password Security
Hashing with bcrypt, never store plain passwords.

### 5. Error Handling
Centralized error handler with proper HTTP status codes.

### 6. Input Validation
Validate all user input before processing.

### 7. Testing
Integration tests with in-memory MongoDB.

### 8. Database Seeding
Scripts to populate initial data.

---

## 🛠️ Technologies Used

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **ODM**: Mongoose
- **Authentication**: JWT (jsonwebtoken)
- **Validation**: express-validator
- **Security**: bcryptjs
- **Testing**: Jest, Supertest
- **In-Memory DB**: mongodb-memory-server

---

## 📖 Learning Resources

### Start Here
1. **[README.md](README.md)** (you are here) - Overview and quick start
2. **[INDEX.md](INDEX.md)** - Complete documentation index
3. **[FOLDER_GUIDE.md](FOLDER_GUIDE.md)** - One-page cheat sheet
4. **[ARCHITECTURE.md](ARCHITECTURE.md)** - Detailed architecture explanation

### Folder Guides
Each folder has its own detailed README:
- [config/README.md](config/README.md) - Configuration management
- [models/README.md](models/README.md) - Database models
- [controllers/README.md](controllers/README.md) - Request handlers
- [services/README.md](services/README.md) - Business logic
- [middleware/README.md](middleware/README.md) - Middleware
- [routes/README.md](routes/README.md) - API routes
- [scripts/README.md](scripts/README.md) - Utility scripts
- [test/README.md](test/README.md) - Testing
- [utils/README.md](utils/README.md) - Helper functions

---

## 🎓 Learning Path

### Beginner
1. Start with `index.js` - understand app setup
2. Read `routes/README.md` - learn routing
3. Read `controllers/README.md` - understand request handling
4. Run the app and test endpoints

### Intermediate
1. Read `services/README.md` - dive into business logic
2. Read `models/README.md` - understand database
3. Read `middleware/README.md` - learn middleware patterns
4. Write tests (read `test/README.md`)

### Advanced
1. Read `config/README.md` - manage configurations
2. Read `scripts/README.md` - create utility scripts
3. Read `utils/README.md` - build reusable helpers
4. Extend the project with new features

---

## 🎓 Common Patterns

### Authentication Pattern
```javascript
router.get('/protected', requireAuth, controller.handler)
```

### Validation Pattern
```javascript
router.post('/create', validateData, controller.create)
```

### Error Handling Pattern
```javascript
try {
  const result = await service.doSomething()
  res.json(result)
} catch (err) {
  next(err)
}
```

### Service Layer Pattern
```javascript
// Controller (thin)
const result = await service.getUser(id)
res.json(result)

// Service (thick)
async function getUser(id) {
  const user = await User.findById(id)
  if (!user) throw new Error('Not found')
  return user
}
```

---

## 📝 Development Workflow

### Adding a New Feature

1. **Define Model** (`models/product.js`)
   ```javascript
   const productSchema = new mongoose.Schema({
     name: String,
     price: Number
   })
   ```

2. **Create Service** (`services/product.service.js`)
   ```javascript
   async function createProduct(data) {
     const product = new Product(data)
     await product.save()
     return product
   }
   ```

3. **Build Controller** (`controllers/product.controller.js`)
   ```javascript
   async function create(req, res, next) {
     try {
       const product = await productService.createProduct(req.body)
       res.status(201).json({ product })
     } catch (err) { next(err) }
   }
   ```

4. **Define Routes** (`routes/product.js`)
   ```javascript
   router.post('/', requireAuth, productController.create)
   ```

5. **Write Tests** (`test/product.test.js`)
   ```javascript
   test('should create product', async () => {
     const res = await request(app)
       .post('/product')
       .send({ name: 'Laptop', price: 999 })
     expect(res.status).toBe(201)
   })
   ```

---

## 🐛 Debugging Tips

### Check Database Connection
```bash
# MongoDB should be running
mongosh mongodb://localhost:27017/mongo_mongoose_demo
```

### View Logs
```javascript
// Add logging in services/controllers
console.log('User created:', user)
```

### Test Individual Functions
```bash
node -e "const service = require('./services/auth.service'); service.login('admin', 'password').then(console.log)"
```

---

## 🔒 Security Best Practices

1. ✅ **Never commit secrets** - use `.env` files
2. ✅ **Hash passwords** - always use bcrypt
3. ✅ **Validate input** - check all user data
4. ✅ **Use HTTPS** in production
5. ✅ **Rate limiting** - prevent brute force
6. ✅ **CORS** - configure allowed origins
7. ✅ **JWT expiration** - set reasonable expiry times

---

## 📚 Further Learning

### Express.js
- [Official Documentation](https://expressjs.com/)
- [Express Best Practices](https://github.com/goldbergyoni/nodebestpractices)

### MongoDB + Mongoose
- [Mongoose Documentation](https://mongoosejs.com/)
- [MongoDB University](https://university.mongodb.com/)

### Authentication
- [JWT.io](https://jwt.io/)
- [OWASP Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)

### Testing
- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [Supertest Documentation](https://github.com/visionmedia/supertest)

---

## 🤝 Contributing

This is a learning project. Feel free to:
- Extend with new features
- Improve existing code
- Add more tests
- Write documentation
- Share with others

---

## 📄 License

MIT License - feel free to use this for learning!

---

## 🎉 Next Steps

1. ✅ Understand the folder structure
2. ✅ Read each folder's README.md
3. ✅ Run and test the application
4. ✅ Write your own features
5. ✅ Deploy to production (Heroku, AWS, etc.)

**Happy Learning! 🚀**

