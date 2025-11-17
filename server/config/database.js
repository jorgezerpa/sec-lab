const mongoose = require('mongoose');

// MongoDB connection URI from environment variables
// Format: mongodb://username:password@host:port/database
const MONGO_URI = process.env.MONGO_URI;

/**
 * Connect to MongoDB database
 * Uses Mongoose ODM with modern connection options:
 * - useNewUrlParser: Use new MongoDB connection string parser
 * - useUnifiedTopology: Use new Server Discovery and Monitoring engine
 */
const connectDatabase = () => {
    mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
        .then(() => {
            console.log("Mongoose Connected");
        })
        .catch((error) => {
            // Note: Consider adding error handling here
            console.error("Database connection error:", error);
        });
}

module.exports = connectDatabase;