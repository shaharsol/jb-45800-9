const axios = require('axios');

(async() => {
    try {
        const response = await axios.put('http://localhost:3000/users')
        console.log(response.status)
        console.log(response.data)

    } catch (e) {

    }


})()

