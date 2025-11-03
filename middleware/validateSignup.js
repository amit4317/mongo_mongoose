const { body, validationResult } = require('express-validator')

const signupValidation = [
  body('uname').isString().notEmpty().withMessage('uname is required'),
  body('pass').isString().isLength({ min: 6 }).withMessage('pass must be at least 6 characters'),
  (req, res, next) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() })
    next()
  }
]

module.exports = signupValidation
