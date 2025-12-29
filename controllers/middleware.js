const { verifyToken } = require('../utils/jwt')

exports.authenticate = (req, res, next) => {
    const authHeader = req.headers.authorization

    if (!authHeader) {
        return res.json({ status: false, message: 'Authorization missing !!' })
    }

    const token = authHeader.split(" ")[1]

    if (!token) {
        return res.json({ status: false, message: 'Token missing !!' })
    }

    try {
        const decoded = verifyToken(token)
        req.user = decoded
        next()
    } catch (error) {
        res.json({ status: false, message: 'Invalid token !!' })
    }
};

exports.authorize = (...roles) => {
    return (req, res, next) => {
        const userRole = req.user.role?.toLowerCase()
        const allowed = roles.map(r => r.toLowerCase())

        console.log("Allowed roles:", allowed)
        console.log("User role:", userRole)

        if (!allowed.includes(userRole)) {
            return res.json({ status: false, message: 'You are not authorized !!' })
        }

        next()
    }
}
