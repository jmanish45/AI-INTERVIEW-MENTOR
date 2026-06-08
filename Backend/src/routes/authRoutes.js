const { Router } = require('express');
const { registerUser, loginUser, logoutUser, getMe } = require('../controllers/auth.controller');
const { authUser } = require('../middleware/authMiddleware');

const authRouter = Router();
authRouter.post('/register', registerUser);
authRouter.post('/login', loginUser);
authRouter.post('/logout', logoutUser);
authRouter.get('/get-me', authUser, getMe);

module.exports = authRouter;
