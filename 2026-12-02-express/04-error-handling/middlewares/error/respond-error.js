const respondError = (err, req, res, next) => {
    res.status(err.status || 500).send(err.message || 'something went wrong...')
}

module.exports = {
    respondError
}