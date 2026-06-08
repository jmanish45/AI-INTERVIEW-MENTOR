const userModel = require('../models/user.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const tokenBlacklist = require('../models/blacklist.model');


async function registerUser(req, res) {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
        return res.status(400).json({
            message: 'Please provide all required fields'
        });
    }
    const userExists = await userModel.findOne(
        {
            $or: [
                { username: username },
                { email: email }
            ]
        }
    );
    if (userExists) {
        return res.status(400).json({
            message: 'User already exists'
        });
    }
    if (password.length < 6) {
        return res.status(400).json({
            message: 'Password must be at least 6 characters long'
        });
    }
    const hash = await bcrypt.hash(password, 10);

    const user = await userModel.create(
        {
            username,
            email,
            password: hash
        }
    );


    const token = jwt.sign(
        {
            id: user._id,
            username: user.username
        }
        , process.env.JWT_SECRET,
        { expiresIn: '1d' }
    );
    res.cookie('token', token, { httpOnly: true });
    res.status(201).json({
        message: 'User registered successfully',
        token
    });
}

async function loginUser(req, res) {
    const { email, username, password } = req.body;
    if (!password || (!email && !username)) {
        return res.status(400).json({
            message: 'Please provide email or username and password'
        });
    }
    if (password.length < 6) {
        return res.status(400).json({
            message: 'Password must be at least 6 characters long'
        });
    }

    const isUser = await userModel.findOne(
        {
            $or: [
                { email: email },
                { username: username }
            ]
        }
    );
    if (!isUser) {

        return res.status(400).json({
            message: 'Invalid credentials'
        });
    }

    const isPasswordMatch = await bcrypt.compare(password, isUser.password);
    if (!isPasswordMatch) {
        return res.status(400).json({
            message: 'Invalid credentials'
        });
    }

    const token = jwt.sign(
        { id: isUser._id, username: isUser.username },
        process.env.JWT_SECRET,
        { expiresIn: '1d' }
    );
    res.cookie('token', token, { httpOnly: true });
    res.status(200).json({
        message: 'User logged in successfully',
        user: {
            username: isUser.username,
            email: isUser.email
        }
    });

}

async function logoutUser(req, res) {
    const token = req.cookies.token;
    if (token) {
        await tokenBlacklist.create({ token });
    }
    res.clearCookie('token');
    res.status(200).json({
        message: 'User logged out successfully'
    });
}

async function getMe(req, res) {
    const user = await userModel.findById(req.user.id).select('-password');
    if (!user) {
        return res.status(404).json({
            message: 'User not found'
        });
    }

    return res.status(200).json({
        message: 'User fetched <suc></suc>cessfully',
        user
    });
}

module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    getMe
};