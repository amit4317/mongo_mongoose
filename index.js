const express = require('express')
const app = express()
const routes = require('./routes')
const errorHandler = require('./middleware/errorHandler')

app.use(express.json())

app.use('/' , routes )

// central error handler (should be after all routes)
app.use(errorHandler)

// export app for testing; only start listener when run directly
if (require.main === module) {
	app.listen(3333, () => console.log('listening to localhost:3333'))
}

module.exports = app