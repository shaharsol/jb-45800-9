const logRequest = (req, res, next) => {
    console.log(req.db)
    next()
}

module.exports = {
    logRequest
} 