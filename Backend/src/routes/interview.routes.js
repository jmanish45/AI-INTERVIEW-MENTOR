const express = require('express');
const { authUser } = require('../middleware/authMiddleware')
const { generateInterviewReportController } = require("../controllers/interview.controller")
const interviewRouter = express.Router();
const upload = require('../middleware/file.middleware')


interviewRouter.post('/', authUser, upload.single('resume'), generateInterviewReportController);



module.exports = interviewRouter;
