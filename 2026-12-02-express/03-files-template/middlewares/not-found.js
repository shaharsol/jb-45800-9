const notFound = (req, res, next) => {
    res.status(404).send('<h1>not found...</h1>')
}

module.exports = {
    notFound
}