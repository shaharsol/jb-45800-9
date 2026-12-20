const { randomUUID } = require('node:crypto')
const { Server } = require('socket.io')

// this WebSockets server will allow any client to contact him
const server = new Server({
    cors: {
        origin: '*'
    }
})

server.on('connection', socket => {

    const id = randomUUID()
    console.log(`receievd a new socket connection... gave it id ${id}`)

    socket.emit('welcome', { id })

    server.emit('new user', { id })
})

server.listen(3010)