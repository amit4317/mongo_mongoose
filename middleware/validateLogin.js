const { body, validationResult } = require('express-validator')

const loginValidation = [
  body('uname').isString().notEmpty().withMessage('uname is required'),
  body('pass').isString().notEmpty().withMessage('pass is required'),
  (req, res, next) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() })
    next()
  }
]

module.exports = loginValidation
