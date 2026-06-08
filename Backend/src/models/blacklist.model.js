const mongoose = require('mongoose');

const blacklistSchema = new mongoose.Schema({
    token : {
        type : String,
        required : [true, "Token is required"]
    }
}, {
    timestamps : true
}
)

const tokenBlacklist = mongoose.model('blacklist', blacklistSchema);

module.exports = tokenBlacklist;
