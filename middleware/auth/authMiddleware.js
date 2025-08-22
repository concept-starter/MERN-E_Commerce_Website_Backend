const jwt = require('jsonwebtoken');

// const authMiddleware = (req, res, next) => {
//     const authHeader = req.headers.authorization;
//     if (!authHeader || !authHeader.startsWith('Bearer ')) {
//         return res.status(401).json({ message: 'No token provided' });
//     }

//     const token = authHeader.split(' ')[1];
//     try {
//         const decoded = jwt.verify(token, process.env.JWT_SECRET);
//         req.user = decoded;
//         next();
//     } catch (err) {
//         return res.status(401).json({ message: 'Invalid token' });
//     }
// };

const authMiddleware = (req, res, next) => {
    const token = req.cookies.token;
    if(!token) return res.status(401).json({
        success: false,
        message: "Unauthorised user!"
    })

    try {
        const decoded = jwt.verify(token, process.env.SECRET_KEY_JWT);
        req.user = decoded;
        next()
    } catch (error) {
        res.status(401).json({
        success: false,
        message: "Unauthorised user!"
    })
    }
}
module.exports = authMiddleware;