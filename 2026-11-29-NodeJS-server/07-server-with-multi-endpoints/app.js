// extract the required function to run a new server
const { createServer } = require('http')

// get the port from env
const port = process.env.PORT || 3000;

// create request handler function (this is the server brain)
const requestHandler = (request, response) => {
    switch (request.url) {
        case '/users':
            response.setHeader('Content-Type', 'text/html')
            return response.end('<h1>users list...</h1>')
            break
        case '/posts':
            response.setHeader('Content-Type', 'text/html')
            return response.end('<h1>posts list...</h1>')
            break
        default:
            response.setHeader('Content-Type', 'text/html')
            response.end('<h1>404 not found....</h1>')
            break;
    }
    
    
}

// create the server
const server = createServer(requestHandler)

// run the server
server.listen(port, () => console.log(`server started on port ${port}`))
