const infoLogger = (req, res, next) => {
     console.log(req.body)
    next()
}

module.exports = infoLogger