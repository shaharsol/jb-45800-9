const pagerDuty = (err, req, res, next) => {
    // realize if needs to send beeper to someone
    // and if so to who...
    console.log('pager duty worked....')
    next(err)
}

module.exports = {
    pagerDuty
}