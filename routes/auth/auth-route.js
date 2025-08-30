const router = require('express').Router();

const {
    register,
    login,
    logoutUser,
} = require('../../controllers/auth/auth-controller')

const authMiddleware = require('../../middleware/auth/authMiddleware')

// TESTING Route
router.get('/register', (req, res) => {
    res.status(200).json({messg: "Success done!"})
})

// REGISTER Route
router.post('/register', register )

// LOGIN Route
router.post('/login', login)

// LOGOUT
// router.post('/logout', logoutUser)
router.post('/logout', logoutUser)

router.get('/check-auth', authMiddleware, (req, res) => {
    const user = req.user;
    res.status(200).json({
        success: true,
        message: "Authenticated user!",
        user,
    })
})

module.exports = router;

