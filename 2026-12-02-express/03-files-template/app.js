const express = require('express')
const { usersRouter } = require('./routers/users')
const { postsRouter } = require('./routers/posts')
const { logRequest } = require('./middlewares/log-request')
const { notFound } = require('./middlewares/not-found')

const port = process.env.PORT || 3000

const app = express()

app.use('/', express.json())
app.use('/', express.urlencoded())
app.use('/', logRequest)

app.use('/users', usersRouter)
app.use('/posts', postsRouter)

app.use('/', notFound)

app.listen(port, () => console.log(`server started on port ${port}`))
