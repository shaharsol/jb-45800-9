// extract the required function to run a new server
const { createServer } = require('http')

// get the port from env
const port = process.env.PORT || 3000;

// create request handler function (this is the server brain)
const requestHandler = (request, response) => response.end('<h1>Hello world</h1>')

// create the server
const server = createServer(requestHandler)

// run the server
server.listen(port, () => console.log(`server started on port ${port}`))
