const connectMySQL = (req, res, next) => {
    console.log('connecting to mysql...')
    const db = {
        host: 'mydb.com'
    }
    req.db = db
    next()
}

module.exports = {
    connectMySQL
}