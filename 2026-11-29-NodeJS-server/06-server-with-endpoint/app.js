// extract the required function to run a new server
const { createServer } = require('http')

// get the port from env
const port = process.env.PORT || 3000;

// create request handler function (this is the server brain)
const requestHandler = (request, response) => {
    if (request.url === '/users') {
        return response.end('user list...')
    }
    response.end('404 not found....')
}

// create the server
const server = createServer(requestHandler)

// run the server
server.listen(port, () => console.log(`server started on port ${port}`))
