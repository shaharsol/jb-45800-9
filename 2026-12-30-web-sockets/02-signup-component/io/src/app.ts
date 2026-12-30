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

    socket.on('post update', paylaod => {
        console.log(`post id ${paylaod.post.id} was updated, need to inform users ${paylaod.recipients}`)
    })
})

const port = config.get<number>('port')
server.listen(port)
console.log(`started io server on ${port}`)