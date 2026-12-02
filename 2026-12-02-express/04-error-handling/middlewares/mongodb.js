const connectMongoDB = (req, res, next) => {
    console.log('connecting to mongodb...')
    const db = {
        host: 'mymongodb.com'
    }
    req.db = db
    next()
}

module.exports = {
   connectMongoDB 
}