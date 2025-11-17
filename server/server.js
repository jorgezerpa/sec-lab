const app = require('./app');
const connectDatabase = require('./config/database');
const cloudinary = require('cloudinary');

// Server port configuration - defaults to 4001 if PORT env variable is not set
const PORT = process.env.PORT || 4001;

// Global error handler for uncaught exceptions (synchronous errors)
// This catches errors that occur outside of async functions or promise chains
process.on('uncaughtException', (err) => {
    console.log(`Error: ${err.message}`);
    process.exit(1);
});

// Database connection - currently commented out
// Uncomment this line when you have MongoDB configured and want to connect
// connectDatabase();

// Cloudinary configuration for image/file upload and storage
// Requires CLOUDINARY_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in environment variables
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Start the Express server
const server = app.listen(PORT, () => {
    console.log(`Server running`)
});

// Global error handler for unhandled promise rejections (asynchronous errors)
// This catches errors in async functions that aren't properly caught
process.on('unhandledRejection', (err) => {
    console.log(`Error: ${err.message}`);
    // Gracefully close the server before exiting
    server.close(() => {
        process.exit(1);
    });
});
