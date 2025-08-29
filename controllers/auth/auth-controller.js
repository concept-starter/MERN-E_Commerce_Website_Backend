const User = require("../../models/User")
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

// REGISTER Controller
const register = async (req, res) => {
    const { userName, email, password } = req.body;

    try {
    // 1. First check if user exists - make sure to use 'const' or 'let'
    const existingUser = await User.findOne({ email });
    
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "User already exists with this email"
      });
    }

        const hashPassword = await bcrypt.hash(password, 10)
        const newUser = new User({
            userName,
            email,
            password: hashPassword
        })

        await newUser.save();
        res.status(200).json({
            success: true,
            message: "Registration successful",
        });
        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: "Some error occured",
        });
    }
}

// LOGIN Controller
const login = async (req, res) => {

    const { email, password } = req.body;

    try {
        const checkUser = await User.findOne({email})  

        if(!checkUser) {
            return res.status(409).json({
                success: false,
                message: "User doesn't exists! Please register first",
            })
        }

        const checkPasswardMatch = await bcrypt.compare(password, checkUser.password)

        if(!checkPasswardMatch) {
            return res.json({
                success: false,
                message: "Incorrect Password! Try again",
            })
        }
        const jsonWebToken = await jwt.sign({
            id: checkUser._id,
            role: checkUser.role,
            email: checkUser.email,
            userName: checkUser.userName,
        }, 
        process.env.SECRET_KEY_JWT,
        {expiresIn: '1d'}
        )

            // res.status(200).json({
            //     success: true,
            //     message: "Logged In",
            //     email: checkUser.email,
            //     token: jsonWebToken
            // });

            res.cookie("token", jsonWebToken, {httpOnly: true, secure: false}).json({
                success: true,
                message: "Logged in successfully",
                user: {
                    email: checkUser.email,
                    role: checkUser.role,
                    id: checkUser._id,
                    userName: checkUser.userName,
                }
            })
        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: "Some error occured",
        });
    }
}

const logoutUser = (req, res) => {
    console.log("hn logout controller me aa raha hai")
  res.clearCookie("token").json({
    success: true,
    message: "Logged out successfully!",
  });
// res.send("Everything is ok in auth-controller")
};

module.exports = { register, login, logoutUser }