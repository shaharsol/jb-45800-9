import { io } from 'socket.io-client'
import config from 'config'

const url = config.get<string>('io.url')

const socket = io(url)

export default socket