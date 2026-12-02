const express = require('express')
const { usersRouter } = require('./routers/users')
const { postsRouter } = require('./routers/posts')

const port = process.env.PORT || 3000

const app = express()



const notSupported = (req, res, next) => {
    res.status(405).send('<h1>method not allowed...</h1>')
}

const notFound = (req, res, next) => {
    res.status(404).send('<h1>not found...</h1>')
}

const logRequest = (req, res, next) => {
    console.log(req.db)
    next()
}





app.use('/', express.json())
app.use('/', express.urlencoded())
app.use('/', logRequest)

app.use('/users', usersRouter)
app.use('/posts', postsRouter)



app.use('/', notFound)


app.listen(port, () => console.log(`server started on port ${port}`))
