import { Server } from 'socket.io'
import config from 'config'

const server = new Server({
    cors: {
        origin: '*'
    }
})

server.on('connection', socket => {

})

const port = config.get<number>('port')
server.listen(port)
console.log(`started io server on ${port}`)