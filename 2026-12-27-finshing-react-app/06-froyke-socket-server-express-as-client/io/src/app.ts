import { Server } from 'socket.io'
import config from 'config'

const server = new Server({
    cors: {
        origin: '*'
    }
})

server.on('connection', socket => {
    console.log('a new client connection')

    socket.on('connection from express', payload => {
        console.log('the above connection is from an express server')
    })
})

const port = config.get<number>('port')
server.listen(port)
console.log(`started io server on ${port}`)