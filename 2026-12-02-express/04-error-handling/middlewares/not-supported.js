const notSupported = (req, res, next) => {
    res.status(405).send('<h1>method not allowed...</h1>')
}

module.exports = {
    notSupported
}