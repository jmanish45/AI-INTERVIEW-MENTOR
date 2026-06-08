const mongoose = require('mongoose');

async function connectDB() {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error('MONGO_URI is not set in environment variables.');
        }

        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to Database');
    }
    catch(err) {
        console.error('Database connection failed:', err.message);
        throw err;
    }
}

module.exports = connectDB;