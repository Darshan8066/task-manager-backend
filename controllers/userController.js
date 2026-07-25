
const User = require("../models/User")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

const registerUser = async (req, res) => {
    try {
        const {
            username,
            email,
            password
        } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "all fields are required"
            })
        }

        if (password.length < 6) {
            return res.status(401).json({
                success: false,
                message: "Password Must be atleast 6 characters"
            })
        }

        const existingUser = await User.findOne({ email })

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "User Already exists"
            })
        }

        const hashedPassword = await bcrypt.hash(
            password,
            10
        )

        const user = await User.create({
            username,
            email,
            password: hashedPassword
        });

        const token = jwt.sign({
            id: user._id,
        },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        res.status(200).json({
            success: true,
            message: "registration Successfully",
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,

            }
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }


};

const loginUser = async (req, res) => {
    try {

        const {
            email,
            password
        } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and Password are required"
            })
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User Not Found"
            });
        }

        const isMAtch = await bcrypt.compare(
            password,
            user.password
        )

        if (!isMAtch) {
            return res.status(400).json({
                success: false,
                message: "Invalid Credentials"
            });
        }

        const token = jwt.sign(
            {
                id: user._id
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        res.status(200).json({
            success: true,
            message: "Login Successfully",
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });

    }

};

module.exports = { registerUser, loginUser }