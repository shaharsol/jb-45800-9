// extract the required function to run a new server
const { createServer } = require('http')

// get the port from env
const port = process.env.PORT || 3000;

// create request handler function (this is the server brain)
const requestHandler = (request, response) => {
    console.log(request)

    const parts = request.url.split('?')
    const path = parts[0]
    const queryString = parts[1]

    switch (path) {
        case '/users':
            switch (request.method) {
                case 'GET': 
                    response.setHeader('Content-Type', 'application/json')
                    return response.end('[{"id":1,"name":"vadym"},{"id":2,"name":"almog"}]')
                    break;
                case 'POST': 
                    response.setHeader('Content-Type', 'text/html')
                    response.writeHead(201)
                    return response.end('<h1>added a user...</h1>')
                    break;
                default:
                    response.setHeader('Content-Type', 'text/html')
                    response.writeHead(405)
                    return response.end('<h1>method not supported</h1>')
                    break;
            }
            break
        case '/posts':
            switch (request.method) {
                case 'GET':
                    response.setHeader('Content-Type', 'text/html')
                    return response.end('<h1>posts list...</h1>')
                    break;
                case 'POST':
                    response.setHeader('Content-Type', 'text/html')
                    return response.end('<h1>added post...</h1>')
                    break;
                default:
                    response.setHeader('Content-Type', 'text/html')
                    return response.end('<h1>method not suported</h1>')
                    break;
            }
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
